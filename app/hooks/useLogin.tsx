import {useState} from "react";
export default function useLogin(){
    const [form, setForm] = useState({usuario: '', senha:''});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
        setForm(f => ({...f, [e.target.name]: e.target.value }));

    return {form, handleChange}
}