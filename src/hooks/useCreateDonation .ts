// src/hooks/donation.hooks.ts
import { useMutation } from "@tanstack/react-query";
import { createDonation, CreateDonationPayload, createPickupRequest, CreatePickupRequestPayload } from "../api/donation/donation.service";


export const useCreateDonation = () => {
    return useMutation({
        mutationFn: (data: CreateDonationPayload) => createDonation(data),
    });
};

export const useCreatePickupRequest = () => {
    return useMutation({
        mutationFn: (data: CreatePickupRequestPayload

        ) =>
            createPickupRequest(data),
    });
};