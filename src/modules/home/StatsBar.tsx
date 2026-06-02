"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface StatsBarProps {
  stats?: string[]; 
  cta1Text?: string;
  cta1Link?: string;
  cta2Text?: string;
  cta2Link?: string;
  cta3Text?: string;
  cta3Link?: string;
}

export default function StatsBar({ 
  stats, 
  cta1Text, cta1Link, 
  cta2Text, cta2Link, 
  cta3Text, cta3Link 
}: StatsBarProps) {
  const router = useRouter();

  const parseStat = (statStr: string) => {
    const [value, label] = statStr.split("|").map(s => s.trim());
    return { value: value || "", label: label || "" };
  };

  const icons = [
    "/images/volunteer.png",
    "/images/program.png",
    "/images/people.png",
    "/images/time.png",
    "/images/event.png"
  ];

  return (
    <div className="relative md:absolute md:left-1/2 md:-bottom-50 lg:-bottom-50 md:-translate-x-1/2 w-full max-w-5xl mx-auto md:mt-0">
      <div className="bg-[#F7CCCC] md:bg-transparent p-10 md:p-0">
        <div className="bg-[#F3F3F3] md:bg-white shadow-xl rounded-2xl p-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-y-6 md:gap-2 relative">
            
            {stats && stats.length > 0 ? (
              stats.map((statStr, index) => {
                const { value, label } = parseStat(statStr);
                return (
                  <div key={index} className="flex items-center">
                    {/* Pehle stat ko chhod kar sabse pehle divider dikhao (Desktop par) */}
                    {index !== 0 && (
                      <div className="hidden md:block">
                         <StatDivider offset="top-1" />
                      </div>
                    )}
                    <Stat 
                      icon={icons[index] || icons[0]} 
                      value={value} 
                      label={label} 
                      constrainWidth={index === 2 || index === 3} 
                    />
                  </div>
                );
              })
            ) : (
              <p className="text-black">No stats available</p>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
            <CTA 
              text={cta1Text || "Services"} 
              color="bg-[#0160BC]" 
              onClick={() => router.push(cta1Link || '/view-all-services')} 
            />
            <CTA 
              text={cta2Text || "Book Appointment"} 
              color="bg-primary text-white" 
              onClick={() => router.push(cta2Link || '/book-appointment')} 
            />
            <div className="col-span-2 md:col-span-1">
              <CTA 
                text={cta3Text || "Room Rental"} 
                color="bg-[#D9D3DA] text-black" 
                onClick={() => router.push(cta3Link || '/view-all-services')}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


function StatDivider({ offset = "-top-3", hidden = false }: { offset?: string; hidden?: boolean }) {
  return (
    <div className={`items-center relative mr-4 ${hidden ? 'hidden md:flex' : 'flex md:flex'}`}>
      <div className="w-px h-10 bg-gray-300"></div>
      <span className={`absolute left-0 -translate-x-1/2 w-2 h-2 bg-red-600 rounded-full ${offset}`} />
    </div>
  );
}

function Stat({ icon, value, label, constrainWidth }: any) {
  return (
    <div className="flex items-center gap-3">
      <Image src={icon} alt={label} width={35} height={35} />
      <div className={constrainWidth ? "max-w-[75px] md:max-w-none" : ""}>
        <p className="font-semibold text-lg md:text-xl text-black">{value}</p>
        <p className="text-[10px] md:text-sm text-gray-600 leading-tight">{label}</p>
      </div>
    </div>
  );
}

function CTA({ text, color, onClick }: any) {
  return (
    <button className={`${color} text-sm w-full py-3 rounded-md font-semibold transition-opacity hover:opacity-90`} onClick={onClick}>
      {text}
    </button>
  );
}