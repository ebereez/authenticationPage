const API_BASE_URL = "https://fakestoreapi.com";

type OptionType = {
  method?: string; 
  body?: {}; 

};

async function fetcher(endpoint: string, options: OptionType = {}) {
  try {
    let response;
    if(!options.method){
        response = await fetch(`${API_BASE_URL}${endpoint}`)
    }else{
        response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: options.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(options.body),
      });
    }   
    
    if(!response.ok){
      throw new Error(`${response.status}`);
    }

    return await response.json();
  }catch(error){
    throw error
  }
}

export {fetcher};
