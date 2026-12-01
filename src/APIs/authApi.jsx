// Simulating backend API calls

export const loginUser = async (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === "admin@eeshan.com" && password === "password123") {
        resolve({
          token: "fake-jwt-token-12345",
          user: {
            name: "Eeshan Admin",
            email,
            phone: "",
            idProof: "",
          },
        });
      } else {
        reject(new Error("Invalid email or password"));
      }
    }, 1500);
  });
};

export const registerUser = async (name, email, password, phone, idProof) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!name || !email || !password || !phone || !idProof) {
        reject(new Error("Please complete all registration fields"));
        return;
      }

      resolve({
        token: "fake-jwt-token-12345",
        user: {
          name,
          email,
          phone: `+91${phone}`,
          idProof,
        },
      });
    }, 1500);
  });
};