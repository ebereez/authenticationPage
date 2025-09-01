const API_BASE_URL = "https://api.example.com";

type OptionType = {
  method?: string;
  headers?: Record<string, string>; 
  body?: any; 
};


async function apiFetcher(endpoint: string, options: OptionType = {}) {
  const defaultHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: options.method || "GET",
      headers: { ...defaultHeaders, ...options.headers },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Error: ${response.status}`);
    }

    return await response.json(); 
  } catch (error) {
    if(error instanceof Error){
        console.error("API Fetch Error:", error.message);
        throw error; 
    }else{
       console.error("API Fetch Error:", error); 
    }
    
  }
}

export {apiFetcher};
