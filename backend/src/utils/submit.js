import axios from 'axios'

const submitCode = async (submission)=>{

  
const options = {
  method: 'POST',
  url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
  headers: {
    'x-rapidapi-key': '9489fe966emsh6dccaca827f34d9p1d240ajsn08dfcaa349b8',
    'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
    'Content-Type': 'application/json'
  },
  data: {
    submission
  }
};

async function fetchData() {
	try {
		const response = await axios.request(options);
		return response.data
	} catch (error) {
		console.error(error);
	}
}

return await fetchData();

}

const wait = async (timer)=>{
  setTimeout(()=>{
   return 1
  },timer)
}

const submitToken = async (resultToken)=>{

const options = {
  method: 'GET',
  url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
  params: {
    tokens: resultToken.join(","),
    base64_encoded: 'true',
    fields: '*'
  },
  headers: {
    'x-rapidapi-key': '9489fe966emsh6dccaca827f34d9p1d240ajsn08dfcaa349b8',
    'x-rapidapi-host': 'judge0-ce.p.rapidapi.com'
  }
};

async function fetchData() {
	try {
		const response = await axios.request(options);
		return response.data
	} catch (error) {
		console.error(error);
	}
}

while(true){
const result = await fetchData();

const isResultObtain = result.submissions.every((r)=>r.status_id>2)

if(isResultObtain)
  return result.submissions

await wait(1000)   //hamara code turant run na ho 1 second tak wait kare uske liye hai
}}

export {submitCode , submitToken}



