import './Login.css'
function Login(){
return(
    <>
    <div className='login'>
    <h2 id='Logo'>Campus Hiring</h2>
    <div id='user'> <label htmlFor="">Username: <input type="email" placeholder='enter username...'></input></label></div>
    <div id='email'><label htmlFor="">Password: <input type="password" placeholder='enter password'></input></label></div>
    <button type="button" onClick={alert='hello'}>Save</button>
    </div>
    </>
)
}
export default Login