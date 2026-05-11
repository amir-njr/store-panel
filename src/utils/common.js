import { jwtDecode } from "jwt-decode";

const shorter = (payload) => payload?.split("-")[0];

// ===================================================
// ===================================================
// ===================================================

const authHandler = () => {
  const token = localStorage.getItem("token");

  if (!token)
    return { message: "لطفا وارد حساب کاربری تان شوید!", error: true };

  const verifiedToken = jwtDecode(token);

  if (!verifiedToken?.id)
    return { message: "لطفا وارد حساب کاربری تان شوید!", error: true };

  const exp = verifiedToken?.exp * 1000;
  const now = Date.now();

  if (now > exp) {
    localStorage.removeItem("token");
    return { message: "توکن منقضی شده است!", error: true };
  }

  return { name: verifiedToken?.username };
};

export { shorter, authHandler };
