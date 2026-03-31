import create from "./global-http-service";

export interface User{
    id: string,
    first_name: string,
    middle_name: string,
    last_name: string,
    email: string,
    username: string,
    role: string,
    profile_pic: string,
    created_at: string,
    updated_at: string,
    contact: {
        personal: number,
        home: number,
        work: number,
    },
    address: {
        street: string,
        city: string,
        province_state: string,
        zip: string,
        country: string,
    }
}

export interface PaginatedResponse<T> {
    current_page: number,
    data: T[],
    last_page: number,
    per_page: number,
    total: number,
    next_page_url: string | null,
    prev_page_url: string | null,
}

export default create('/users/paginated')