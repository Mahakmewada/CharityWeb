"use client";

import { useMemo, useState } from "react";
import Button from "@/src/components/common/Button";
import {
  BriefcaseBusiness,
  CalendarDays,
  CircleAlert,
  Clock3,
  FileText,
  BadgeDollarSign,
  X,
} from "lucide-react";
import Image from "next/image";
import { useApplyCareer, useGetCareers } from "@/src/hooks/career.hooks";

type BenefitItem = {
  title: string;
  description: string;
  icon: string;
};

type JobType = {
  _id: number;
  title: string;
  company: string;
  description: string;
  type: string;
  date: string;
  status: string;
  notes: string;
  details: string;
  location?: string;
  salary?: string;
  shift?: string;
  vacancy?: string;
};

interface CareersBlockProps {
  sectionHeading?: string;
  introText?: string;
  jobsTitle?: string;
  filterLabel?: string;
  applyFiltersText?: string;
  detailsButtonText?: string;
  applyButtonText?: string;
  detailsModalCta?: string;
  applyModalTitle?: string;
  submitButtonText?: string;
  successTitle?: string;
  successMessage?: string;
  successButtonText?: string;
  benefits?: BenefitItem[];
}

const defaultBenefits: BenefitItem[] = [
  {
    title: "Give Back",
    description: "Make a positive impact and support your local community.",
    icon: "/images/career1.svg",
  },
  {
    title: "Gain Experience",
    description: "Develop new skills and gain valuable experience.",
    icon: "/images/career2.svg",
  },
  {
    title: "Meet New People",
    description:
      "Connect with others who share your passion for helping others.",
    icon: "/images/career3.svg",
  },
];

export default function CareersBlock({
  sectionHeading = "Why Volunteer With Us?",
  introText = "Volunteer opportunities are listed below. If you don’t see a role that fits your skills, interests, or availability, or if no positions are currently posted, please check back soon as we regularly add new opportunities. You may also contact us to discuss other ways you can get involved.",
  jobsTitle = "Volunteer Jobs",
  filterLabel = "All Locations",
  applyFiltersText = "Apply Filters",
  detailsButtonText = "View Details",
  applyButtonText = "Apply",
  detailsModalCta = "Apply For Position",
  applyModalTitle = "Apply for Position",
  submitButtonText = "Submit Application",
  successTitle = "Application Submitted",
  successMessage = "Thank you for applying to volunteer with V'Peters Initiative. Your application has been successfully submitted and is currently under review. Our team will contact you if additional information is needed.",
  successButtonText = "Back To Dashboard",
  benefits: cmsBenefits,
}: CareersBlockProps) {
  const [selectedJob, setSelectedJob] = useState<JobType | null>(null);
  const [openDetailsModal, setOpenDetailsModal] = useState(false);
  const [openApplyModal, setOpenApplyModal] = useState(false);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [fileName, setFileName] = useState("");

  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    status: "",
    search: "",
  });

  const { data, isLoading, isError } = useGetCareers(params);
  const { mutateAsync, isPending } = useApplyCareer();

  const jobs = data?.items || [];
  const pagination = data?.pagination;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    comments: "",
  });

  const displayBenefits = useMemo(() => {
    return Array.isArray(cmsBenefits) && cmsBenefits.length > 0
      ? cmsBenefits
      : defaultBenefits;
  }, [cmsBenefits]);

  const handleOpenDetails = (job: JobType) => {
    setSelectedJob(job);
    setAgreed(false);
    setOpenDetailsModal(true);
  };

  const handleOpenApply = (job: JobType) => {
    setSelectedJob(job);
    setOpenApplyModal(true);
  };

  const handleCloseAll = () => {
    setOpenDetailsModal(false);
    setOpenApplyModal(false);
    setOpenSuccessModal(false);
  };

  const handleProceedToApply = () => {
    setOpenDetailsModal(false);
    setOpenApplyModal(true);
  };

  const handlePrevPage = () => {
    if ((pagination?.page || 1) > 1) {
      setParams((prev) => ({
        ...prev,
        page: prev.page - 1,
      }));
    }
  };

  const handleNextPage = () => {
    if (pagination && pagination.page < pagination.totalPages) {
      setParams((prev) => ({
        ...prev,
        page: prev.page + 1,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const formDataPayload = new FormData();

      formDataPayload.append("careerId", String(selectedJob?._id));
      formDataPayload.append("name", formData.name);
      formDataPayload.append("email", formData.email);
      formDataPayload.append("phone", formData.phone);
      formDataPayload.append("comments", formData.comments || "");

      if (cvFile) {
        formDataPayload.append("cv", cvFile);
      }

      await mutateAsync(formDataPayload);

      setOpenApplyModal(false);
      setOpenSuccessModal(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        comments: "",
      });
      setFileName("");
      setCvFile(null);
    } catch (error: any) {
      console.error(error);
      alert(error?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <>
      <section className="bg-[#f8f8f8] min-h-screen py-10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
          <div>
            <h2 className="text-2xl md:text-2xl font-semibold text-black">
              {sectionHeading}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
              {displayBenefits.map((item, index) => (
                <div
                  key={`${item.title}-${index}`}
                  className="bg-[#ffffff] rounded-md px-5 py-5 shadow-sm border border-gray-100 flex items-start gap-4"
                >
                  <Image
                    src={item.icon || "/images/career1.svg"}
                    alt={item.title}
                    width={74}
                    height={74}
                    className="w-[15px] h-[15px] md:w-[74px] md:h-[74px]"
                  />
                  <div>
                    <h3 className="text-2xl font-semibold text-black leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-base text-gray-500 leading-snug mt-1 max-w-[220px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-center text-lg text-text leading-7 max-w-4xl mx-auto mt-8">
              {introText}
            </p>
          </div>

          <div className="mt-14">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <h3 className="text-2xl font-semibold text-black">{jobsTitle}</h3>

              {/* Future filter UI if needed from CMS
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex h-11 min-w-[150px] items-center overflow-hidden rounded-md border border-gray-300 bg-white">
                  <button className="flex items-center gap-2 whitespace-nowrap px-4 text-sm text-gray-600">
                    {filterLabel}
                  </button>
                </div>

                <Button>{applyFiltersText}</Button>
              </div>
              */}
            </div>

            <div className="mt-6 space-y-5">
              {isLoading ? (
                <div className="rounded-md border border-gray-200 bg-white p-6 text-center text-gray-500">
                  Loading careers...
                </div>
              ) : isError ? (
                <div className="rounded-md border border-red-200 bg-red-50 p-6 text-center text-red-500">
                  Failed to load careers
                </div>
              ) : jobs.length === 0 ? (
                <div className="rounded-md border border-gray-200 bg-white p-6 text-center text-gray-500">
                  No careers found
                </div>
              ) : (
                jobs.map((job: any) => (
                  <div
                    key={job._id}
                    className="rounded-md border border-gray-100 bg-[#f9f9f9] px-5 py-5 shadow-sm"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex gap-4">
                        <Image
                          src="/images/assistant.svg"
                          alt="assistant"
                          width={74}
                          height={74}
                          className="h-[15px] w-[15px] md:h-[40px] md:w-[40px]"
                        />
                        <div>
                          <h4 className="text-2xl font-bold leading-tight text-black">
                            {job.vacancy || "--"}
                          </h4>
                          <p className="mt-1 text-base text-gray-600">
                            {job.company || "--"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-base text-gray-800 lg:pt-2">
                        <Clock3 className="h-4 w-4" />
                        <span>{job.location || "--"}</span>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                      <div className="flex flex-col gap-4 text-base text-gray-800 md:flex-row md:flex-wrap md:gap-8">
                        <div className="flex items-center gap-2">
                          <CalendarDays className="h-5 w-5" />
                          <span>{job.salary || "--"}</span>
                        </div>

                        <div className="flex items-center gap-2 text-base">
                          <BriefcaseBusiness className="h-5 w-5" />
                          <span>{job.shift || "--"}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleOpenDetails(job)}
                          className={`h-10 rounded-md border px-5 text-sm font-medium transition ${
                            job.status === "Complete"
                              ? "border-green-300 bg-white text-green-600 hover:bg-green-50"
                              : "border-red-300 bg-white text-red-600 hover:bg-red-50"
                          }`}
                        >
                          {detailsButtonText}
                        </button>

                        <button
                          onClick={() => handleOpenApply(job)}
                          className="h-10 rounded-md bg-red-600 px-5 text-sm font-semibold text-white transition hover:bg-red-700"
                        >
                          {applyButtonText}
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {pagination && (
              <div className="mt-6 flex flex-col gap-4 rounded-md border border-gray-200 bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-sm text-gray-600">
                  Page{" "}
                  <span className="font-semibold text-black">
                    {pagination.page}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-black">
                    {pagination.totalPages}
                  </span>
                  <span className="mx-3 ms-5">
                    Total:{" "}
                    <span className="font-semibold text-black">
                      {pagination.total}
                    </span>
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePrevPage}
                    disabled={pagination.page <= 1 || isLoading}
                    className="h-10 rounded-md border border-gray-300 px-4 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Prev
                  </button>

                  <div className="flex h-10 min-w-[44px] items-center justify-center rounded-md border border-red-200 bg-red-50 px-4 text-sm font-semibold text-red-600">
                    {pagination.page}
                  </div>

                  <button
                    onClick={handleNextPage}
                    disabled={pagination.page >= pagination.totalPages || isLoading}
                    className="h-10 rounded-md border border-gray-300 px-4 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {openDetailsModal && selectedJob && (
        <ModalWrapper onClose={() => setOpenDetailsModal(false)}>
          <div className="bg-white rounded-[10px] w-full max-w-[760px] max-h-[90vh] overflow-y-auto shadow-xl overflow-hidden">
            <div className="bg-[#F7EEFA] px-5 py-3 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-[20px] md:text-2xl font-semibold text-black">
                {selectedJob.vacancy || "--"}
              </h2>
              <button
                onClick={() => setOpenDetailsModal(false)}
                className="text-black"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-5 md:p-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex gap-4">
                  <Image
                    src="/images/assistant.svg"
                    alt="assistant"
                    width={40}
                    height={40}
                    className="w-10 h-10 md:w-12 md:h-12"
                  />
                  <div>
                    <h3 className="text-2xl leading-tight font-bold text-black">
                      {selectedJob.vacancy || "--"}
                    </h3>
                    <p className="text-lg text-black mt-1">
                      {selectedJob.company || "--"}
                    </p>
                  </div>
                </div>

                <button className="px-6 h-11 rounded-md border border-primary text-primary bg-white font-semibold text-base">
                  Open
                </button>
              </div>

              <div className="border-t border-b border-gray-200 mt-5 py-3">
                <p className="text-[17px] text-black">
                  Hiring for {selectedJob.vacancy} at {selectedJob.company} located in{" "}
                  {selectedJob.location}.
                </p>
              </div>

              <div className="space-y-4 py-5">
                <div className="flex items-start gap-3 text-[17px] text-gray-700">
                  <Clock3 className="w-5 h-5 mt-0.5 text-black" />
                  <p>
                    <span className="font-semibold text-black">Location :</span>{" "}
                    {selectedJob.location || "--"}
                  </p>
                </div>

                <div className="flex items-start gap-3 text-[17px] text-gray-700">
                  <BadgeDollarSign className="w-5 h-5 mt-0.5 text-black" />
                  <p>
                    <span className="font-semibold text-black">Salary :</span>{" "}
                    {selectedJob.salary || "--"}
                  </p>
                </div>

                <div className="flex items-start gap-3 text-[17px] text-gray-700">
                  <FileText className="w-5 h-5 mt-0.5 text-black" />
                  <p>
                    <span className="font-semibold text-black">Shift :</span>{" "}
                    {selectedJob.shift || "--"}
                  </p>
                </div>
              </div>

              <div className="border-t border-b border-gray-200 py-4">
                <div className="bg-[#F7EEFA] rounded-md px-5 py-4">
                  <div className="flex items-start gap-3">
                    <CircleAlert className="w-4 h-4 mt-1 text-red-500 shrink-0" />
                    <div>
                      <p className="text-[16px] md:text-[18px] font-semibold text-black">
                        This position requires dedication and responsibility.
                      </p>
                      <p className="text-[18px] text-gray-500 mt-3 leading-7">
                        Please ensure you are available for the selected shift before applying.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <label className="flex items-center gap-3 py-4 text-[18px] text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="w-4 h-4"
                />
                <span>I am interested in this position.</span>
              </label>

              <div className="border-t border-gray-200 pt-5 flex justify-center">
                <Button disabled={!agreed} onClick={handleProceedToApply}>
                  {detailsModalCta}
                </Button>
              </div>
            </div>
          </div>
        </ModalWrapper>
      )}

      {openApplyModal && selectedJob && (
        <ModalWrapper onClose={() => setOpenApplyModal(false)}>
          <div className="bg-white rounded-[10px] w-full max-w-[760px] max-h-[90vh] overflow-y-auto shadow-xl overflow-hidden">
            <div className="bg-[#F7EEFA] px-5 py-3 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-[20px] md:text-2xl font-semibold text-black">
                {applyModalTitle}
              </h2>
              <button
                onClick={() => setOpenApplyModal(false)}
                className="text-black"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 md:p-6">
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full h-12 rounded-md border border-gray-300 px-4 outline-none text-base"
                  required
                />

                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="w-full h-12 rounded-md border border-gray-300 px-4 outline-none text-base"
                  required
                />

                <input
                  type="tel"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="w-full h-12 rounded-md border border-gray-300 px-4 outline-none text-base"
                  required
                />

                <div>
                  <p className="text-[18px] text-gray-600 mb-2">
                    Upload CV (Optional)
                  </p>

                  <label className="border border-dashed border-sky-300 bg-[#EEF8FF] rounded-md min-h-[160px] flex flex-col items-center justify-center text-center cursor-pointer">
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        setFileName(file ? file.name : "");
                        setCvFile(file || null);
                      }}
                    />
                    <Image
                      src="/images/upload-icon.svg"
                      alt="upload"
                      width={28}
                      height={28}
                      className="mb-2"
                    />
                    <p className="text-gray-600 text-sm">
                      {fileName || "No files Choose"}
                    </p>
                    <span className="mt-3 inline-flex items-center justify-center h-9 px-5 rounded-md bg-[#27788D] text-white text-sm font-medium">
                      Choose File
                    </span>
                  </label>
                </div>

                <textarea
                  placeholder="Comments (Optional)"
                  rows={4}
                  value={formData.comments}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      comments: e.target.value,
                    }))
                  }
                  className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none text-base resize-none"
                />
              </div>

              <div className="pt-5 flex justify-center">
                <Button type="submit" disabled={isPending}>
                  {isPending ? "Submitting..." : submitButtonText}
                </Button>
              </div>
            </form>
          </div>
        </ModalWrapper>
      )}

      {openSuccessModal && (
        <ModalWrapper onClose={() => setOpenSuccessModal(false)}>
          <div className="bg-white rounded-[10px] w-full max-w-[760px] max-h-[90vh] overflow-y-auto shadow-xl overflow-hidden">
            <div className="px-5 py-4 flex justify-end">
              <button onClick={() => setOpenSuccessModal(false)}>
                <X className="w-6 h-6 text-black" />
              </button>
            </div>

            <div className="px-6 pb-6 text-center">
              <div className="flex justify-center">
                <Image
                  src="/images/confirm.svg"
                  alt="confirmation"
                  width={20}
                  height={20}
                  className=" w-[64px] h-[64px] md:w-[100px] md:h-[100px]"
                />
              </div>

              <h3 className="text-[24px] md:text-[24px] font-semibold text-black mt-5">
                {successTitle}
              </h3>

              <div className="border-t border-b border-gray-200 py-6 mt-5">
                <p className="text-[18px] leading-8 text-black max-w-[640px] mx-auto">
                  {successMessage}
                </p>
              </div>

              <div className="pt-6">
                <Button onClick={handleCloseAll}>{successButtonText}</Button>
              </div>
            </div>
          </div>
        </ModalWrapper>
      )}
    </>
  );
}

function ModalWrapper({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[999] bg-black/35 overflow-y-auto">
      <div
        className="min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-8"
        onClick={onClose}
      >
        <div
          className="relative w-full flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    </div>
  );
}