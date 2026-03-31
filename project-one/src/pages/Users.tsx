import { FaPlus } from "react-icons/fa";
import useUsers from "../hooks/useUsers";
import { MdDelete, MdEdit } from "react-icons/md";
import userService, { type User } from "../services/user-service";
import { getEllipsisPages } from "../utils/pagination";

const Users = () => {
  const {
    users,
    pagination,
    error,
    loading,
    page,
    setPage,
    perPage,
    setPerPage,
  } = useUsers();

  const getFullName = (user: User) =>
    [user.first_name, user.middle_name, user.last_name]
      .filter(Boolean)
      .join(" ");

  const getFullAddress = (user: User) =>
    [
      user.address.street,
      user.address.province_state,
      user.address.city,
      user.address.country,
      user.address.zip,
    ]
      .filter(Boolean)
      .join(", ");

  return (
    <>
      <div className="flex justify-between items-center mb-3">
        <h1 className="font-bold text-2xl mb-0">Users</h1>
        <button className="rounded bg-blue-800 text-white py-1 px-4 flex items-center cursor-pointer hover:bg-blue-900">
          <FaPlus className="text-white me-1 text-sm" />
          Add User
        </button>
      </div>
      <div className="table-wrapper">
        <table className="table table-sm">
          <thead>
            <tr>
              <th style={{ width: "4%" }}>S.No.</th>
              <th style={{ width: "18%" }}>Name</th>
              <th style={{ width: "24%" }}>Email</th>
              <th style={{ width: "20%" }}>Role</th>
              <th style={{ width: "28%" }}>Address</th>
              <th style={{ width: "6%" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user.id}>
                <td>{(page - 1) * (pagination?.per_page ?? 1) + index + 1}</td>
                <td>{getFullName(user)}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{getFullAddress(user)}</td>
                <td>
                  <div className="flex">
                    <a className="text-blue-800 me-2">
                      <MdEdit />
                    </a>
                    <a className="text-red-800 me-2">
                      <MdDelete />
                    </a>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagination && (
        <div className="flex justify-end gap-2">
          <div className="flex gap-2">
            <span>Rows per page:</span>
            <select
              className="border border-gray-200 px-2 py-1"
              value={perPage}
              onChange={(e) => {
                setPage(1), setPerPage(Number(e.target.value));
              }}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </div>
          <button
            disabled={!pagination?.prev_page_url}
            onClick={() => setPage(page - 1)}
          >
            Prev
          </button>
          {getEllipsisPages(page, pagination.last_page).map((item, index) =>
            item === "..." ? (
              <span key={index} className="px-2">
                ...
              </span>
            ) : (
              <button
                key={item}
                onClick={() => setPage(item)}
                className={
                  item === page ? "bg-blue-600 text-white px-2" : "px-2"
                }
              >
                {item}
              </button>
            )
          )}

          <button
            disabled={!pagination?.next_page_url}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </>
  );
};

export default Users;
