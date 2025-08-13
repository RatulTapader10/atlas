import { useEffect, useState } from "react";
import axios from 'axios';

function Home(){
    const [data,setData] = useState([]);
    const [name, setName]=useState("")
    const [email, setEmail]=useState("")
    const [password, setPassword]=useState("");
    //const [user,setUser]=useState();

    useEffect(()=>{
        fetch("http://localhost:3001/fetch-detail",{
            method: "GET"
        })
        .then((res) => res.json())
        .then((data) => {
            console.log(data,"userData");
            setData(data.data);
        })
    }, []);
    const handleSubmit = (id) =>{
        axios.post('http://localhost:3001/updateuser',{id,name,email,password})
        
    }
    
    return(
        <>
        <h2>Welcome Boss here your customers data</h2>
        <div className="card-body py-md-4">
                <table style={{width: 500}}>
                    <tr>
                        <th>Id</th>
                        <th>name</th>
                        <th>email</th>
                        <th>Password</th>
                        <th>Action</th>
                    </tr>
                    {data.map((k) => {
                        return(
                            <tr>
                                <td>{k._id}</td>
                                <td>{k.name}</td>
                                <td>{k.email}</td>
                                <td>{k.password}</td>
                            </tr>
                        );
                    })}
                </table>
        </div>
        </>
    );
}
export default Home;