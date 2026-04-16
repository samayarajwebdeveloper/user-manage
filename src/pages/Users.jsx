import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../services/api";
import UserCard from "../components/UserCard";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import useDebounce from "../hooks/useDebounce";

// 🔥 IMPORT HELPERS
import {
  searchUsers,
  sortUsers,
  filterUsers,
  paginate,
  getUnique
} from "../utils/helpers";

export default function Users() {
  const [users, setUsers] = useState([]);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [page, setPage] = useState(1);

  const [filters, setFilters] = useState({
    gender: "all",
    company: "all",
    fruit: "all",
    ageRange: "all",
    status: "all",
  });

  const debounced = useDebounce(search, 500);

  useEffect(() => {
    getUsers().then(setUsers);
  }, []);

  // 🔥 STEP 1 → SEARCH
  let data = searchUsers(users, debounced);

  // 🔥 STEP 2 → FILTER
  data = filterUsers(data, filters);

  // 🔥 STEP 3 → SORT
  data = sortUsers(data, sortBy);

  // 🔥 STEP 4 → PAGINATION
  const perPage = 6;
  const paginatedData = paginate(data, page, perPage);

  // 🔥 UNIQUE VALUES (for dropdowns)
  const companies = getUnique(users, "company");
  const fruits = getUnique(users, "favoriteFruit");

  const handleDelete = async (id) => {
    if (confirm("Are you sure?")) {
      await deleteUser(id);
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  const handleFilterChange = (key, value) => {
    setPage(1); // reset page
    setFilters({ ...filters, [key]: value });
  };

  const resetFilters = () => {
    setFilters({
      gender: "all",
      company: "all",
      fruit: "all",
      ageRange: "all",
      status: "all",
    });
  };

  return (
    <div>

      {/* 🔍 SEARCH */}
      <SearchBar setSearch={setSearch} />

      {/* 🔽 SORT */}
      <div>
        <label>Sort: </label>
        <select onChange={(e) => setSortBy(e.target.value)}>
          <option value="">All</option>
          <option value="name">Name</option>
          <option value="age">Age</option>
          <option value="company">Company</option>
        </select>
      </div>

      {/* 🔽 FILTERS */}
      <div className="filters">

        <select onChange={(e)=>handleFilterChange("gender", e.target.value)}>
          <option value="all">All Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <select onChange={(e)=>handleFilterChange("company", e.target.value)}>
          {companies.map((c, i) => (
            <option key={i} value={c}>{c}</option>
          ))}
        </select>

        <select onChange={(e)=>handleFilterChange("fruit", e.target.value)}>
          {fruits.map((f, i) => (
            <option key={i} value={f}>{f}</option>
          ))}
        </select>

        <select onChange={(e)=>handleFilterChange("status", e.target.value)}>
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <select onChange={(e)=>handleFilterChange("ageRange", e.target.value)}>
          <option value="all">All Age</option>
          <option value="18-25">18-25</option>
          <option value="26-35">26-35</option>
          <option value="36-50">36-50</option>
          <option value="50+">50+</option>
        </select>

        <button onClick={resetFilters}>Reset</button>

      </div>

      {/* 👤 USERS */}
      {paginatedData.map((u) => (
        <UserCard key={u.id} user={u} onDelete={handleDelete} />
      ))}

      {/* 📄 PAGINATION */}
      <Pagination
        total={data.length}
        perPage={perPage}
        page={page}
        setPage={setPage}
      />
    </div>
  );
}