type User = {
    id: number;
    userName: string;
    email: string;
}

const userProfile: User = {
    id: 1,
    userName: 'John Doe',
    email: 'An@gmail.com'
}

//const userId = userProfile.id;

// Destructuring
const { id: userId, userName} = userProfile
console.log(userId);


type Options = {
    url: string;
    method: 'GET' | 'POST' 
 }

function makeAIPCall ({ url, method }: Options) {
    console.log(`Making a ${method} request to ${url}`);
}

const requestOptions: Options = { 
    url: '/api/data',
    method: 'POST'
}
makeAIPCall(requestOptions);