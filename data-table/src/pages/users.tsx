import { TextField } from "@mui/material";
import { DataGrid, type GridPaginationModel } from "@mui/x-data-grid";
import axios from "axios";
import { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";

const Users = () => {
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const debounceSearch = useDebounce(search, 500);
  const [rowCount, setRowCount] = useState(0);
  const [rows, setRows] = useState([]);

  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 5,
  });

  //const [sortModel, setSortModel] = useState<GridSortModel>([]);

  const columns = [
    { field: "id", headerName: "ID", width: 90 },
    { field: "name", headerName: "Name", flex: 1 },
    { field: "username", headerName: "Username", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
  ];

  const fetchUsers = async () => {
    setLoading(true);

    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users",
      );

      let data = response.data;

      //search filter
      if (debounceSearch) {
        data = data.filter((user: any) => user.name.toLowerCase().indexOf(debounceSearch.toLowerCase()) !== -1)
      }

      //sorting
      // if(sortModel.length > 0){
      //   const {field, sort} = sortModel[0];

      //   data.sort((a: any, b: any) => {
      //     if(a[field] < b[field]) return sort === "asc" ? -1 : 1;
      //     if(a[field] > b[field]) return sort === "asc" ? 1 : -1;
      //     return 0;
      //   });
      // }

      setRowCount(data.length);

      //Pagination
      const start = paginationModel.page * paginationModel.pageSize;
      const end = start + paginationModel.pageSize;

      setRows(data.slice(start, end));
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, [paginationModel.page, paginationModel.pageSize, debounceSearch]);

  return (
    <>
      <h1>Users</h1>
      <TextField
        label="Search User"
        variant="outlined"
        size="small"
        sx={{ mb: 2 }}
        onChange={(e) => {
          setSearch(e.target.value);
          setPaginationModel((prev) => ({
            ...prev,
            page: 0,
          }));
        }}
      />
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        pagination
        paginationMode="server"

        // sortingMode="server"

        rowCount={rowCount}
        paginationModel={paginationModel}
        onPaginationModelChange={(model) => setPaginationModel(model)}
        pageSizeOptions={[5, 10, 20]}
        sortingOrder={["asc", "desc"]}

        // sortModel={sortModel}
        // onSortModelChange={setSortModel}
        disableRowSelectionOnClick
      />
    </>
  );
};

export default Users;
