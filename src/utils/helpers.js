// 🔹 Calculate Dashboard Stats
export const getStats = (users) => {
  const total = users.length;

  const active = users.filter((u) => u.isActive).length;

  const avgAge =
    total > 0
      ? users.reduce((sum, u) => sum + u.age, 0) / total
      : 0;

  return {
    total,
    active,
    avgAge: avgAge.toFixed(1),
  };
};



// 🔹 Search Users
export const searchUsers = (users, search) => {
  if (!search) return users;

  const term = search.toLowerCase();

  return users.filter(
    (u) =>
      u.name.toLowerCase().includes(term) ||
      u.email.toLowerCase().includes(term) ||
      u.company.toLowerCase().includes(term)
  );
};



// 🔹 Sort Users
export const sortUsers = (users, sortBy) => {
  const sorted = [...users];

  switch (sortBy) {
    case "name":
      return sorted.sort((a, b) =>
        a.name.localeCompare(b.name)
      );

    case "age":
      return sorted.sort((a, b) => a.age - b.age);

    case "company":
      return sorted.sort((a, b) =>
        a.company.localeCompare(b.company)
      );

    default:
      return users;
  }
};



// 🔹 Filter Users
export const filterUsers = (users, filters) => {
  return users.filter((u) => {
    return (
      (filters.gender === "all" || u.gender === filters.gender) &&
      (filters.company === "all" || u.company === filters.company) &&
      (filters.fruit === "all" || u.favoriteFruit === filters.fruit) &&
      (filters.status === "all" ||
        (filters.status === "active" ? u.isActive : !u.isActive)) &&
      (filters.ageRange === "all" || checkAge(u.age, filters.ageRange))
    );
  });
};



// 🔹 Age Range Helper
const checkAge = (age, range) => {
  switch (range) {
    case "18-25":
      return age >= 18 && age <= 25;
    case "26-35":
      return age >= 26 && age <= 35;
    case "36-50":
      return age >= 36 && age <= 50;
    case "50+":
      return age > 50;
    default:
      return true;
  }
};



// 🔹 Pagination Helper
export const paginate = (data, page, perPage) => {
  const start = (page - 1) * perPage;
  return data.slice(start, start + perPage);
};



// 🔹 Get Unique Values (for dropdown filters)
export const getUnique = (users, key) => {
  return ["all", ...new Set(users.map((u) => u[key]))];
};