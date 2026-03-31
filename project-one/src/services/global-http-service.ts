import apiClient from "./api-client";

interface Data{
    id: number | string
}

class GlobalHttpService {
  endpoint: string;

  constructor(endpoint: string) {
    this.endpoint = endpoint;
  }

  getAll<T>() {
    const controller = new AbortController();
    const request = apiClient.get<T[]>(this.endpoint, {
      signal: controller.signal,
    });

    return { request, cancel: () => controller.abort() };
  }

  getPaginated<T>(params: {page: number, per_page: number}){
    const controller = new AbortController();
    const request = apiClient.get<T>(this.endpoint, {
      params,
      signal: controller.signal
    });

    return { request, cancel: () => controller.abort() }
  }

  create<T>(data: T){
    return apiClient.post(this.endpoint, data)
  }

  update<T extends Data>(data: T){
    return apiClient.patch(`${this.endpoint}/${data.id}`, data)
  }

  delete(id: string){
    return apiClient.delete(`${this.endpoint}/${id}`)
  }
}

const create = (endpoint: string) => new GlobalHttpService(endpoint);

export default create;
