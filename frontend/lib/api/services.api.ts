import { SERVICES_DATA, Service } from "@/data/services";
import { fetchApi, isMockMode } from "./client";

export async function getServices(): Promise<Service[]> {
  if (isMockMode()) {
    return Promise.resolve(SERVICES_DATA);
  }
  return fetchApi<Service[]>("/api/v1/services");
}

export async function getServiceById(id: string): Promise<Service | undefined> {
  if (isMockMode()) {
    return Promise.resolve(SERVICES_DATA.find((s) => s.id === id));
  }
  return fetchApi<Service>(`/api/v1/services/${id}`);
}
