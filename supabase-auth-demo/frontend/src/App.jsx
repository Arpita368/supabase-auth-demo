import {useState} from 'react';import api from './api';
export default function(){const[e,se]=useState(''),[p,sp]=useState(''),[m,sm]=useState('');
const call=async(path)=>{try{let r=await api.post(path,{email:e,password:p});sm(r.data.message);}catch(err){sm(err.response?.data?.detail||'Error');}};
return <div style={{maxWidth:300,margin:'40px auto'}}>
<h2>Supabase Auth Demo</h2>
<input placeholder='Email' value={e} onChange={x=>se(x.target.value)}/><br/><br/>
<input type='password' placeholder='Password' value={p} onChange={x=>sp(x.target.value)}/><br/><br/>
<button onClick={()=>call('/register')}>Register</button>
<button onClick={()=>call('/login')} style={{marginLeft:10}}>Login</button>
<p>{m}</p></div>}