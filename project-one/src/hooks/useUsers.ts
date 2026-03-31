import { useEffect, useState } from "react";
import userService, { type PaginatedResponse, type User } from "../services/user-service";
import { CanceledError } from "axios";

const useUsers = () => {
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [users, setUsers] = useState<PaginatedResponse<User> | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    setLoading(true);
    const { request, cancel } = userService.getPaginated<PaginatedResponse<User>>({page, per_page: perPage});

    request
      .then((response) => {
        setUsers(response.data);
        console.log("Users", response.data);
      })
      .catch((error) => {
        if (error instanceof CanceledError) return;
        setError(error.message);
        console.log(error);
      })
      .finally(() => setLoading(false));

    return () => {
        cancel();
    }
  }, [page, perPage]);

  return { users: users?.data ?? [], pagination: users, loading, error, page, setPage, perPage, setPerPage };
};

export default useUsers;
