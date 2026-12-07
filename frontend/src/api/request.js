async function request(endpoint, options = {}) {
  const { method = "GET", data = null} = options;

  const fetchOptions = {
    method,
    headers: { "Content-Type": "application/json" },
  };

  if (data) fetchOptions.body = JSON.stringify(data);

  const response = await fetch(`/api${endpoint}`, fetchOptions);
  const result = await response.json();

  if (!response.ok || !result.success) {
    const error = new Error(result.message || "Error en la solicitud");
    error.status = response.status;
    throw error;
  }
  return result;
}

export const callApi = {
  get: (endpoint) => request(endpoint),
  post: (endpoint, data) => request(endpoint, { method: "POST", data }),
  put: (endpoint, data) => request(endpoint, { method: "PUT", data }),
  patch: (endpoint, data) => request(endpoint, { method: "PATCH", data }),
  delete: (endpoint) => request(endpoint, { method: "DELETE" }),
};
