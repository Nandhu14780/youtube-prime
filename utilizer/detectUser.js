export const loginUser = (name)=> localStorage.setItem("user",name);
export const logoutUser = ()=> localStorage.removeItem("user");
export const getUser = ()=> {
  const name = localStorage.getItem("user");
  return name ? {name} : null;
}