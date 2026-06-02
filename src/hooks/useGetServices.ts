import { useQuery } from '@tanstack/react-query';
import { getAllServices } from '@/src/api/services/services.service';

export default function useGetServices() {
  return useQuery({
    queryKey: ['services'],
    queryFn: getAllServices,
  });
}