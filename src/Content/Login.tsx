
export default function Login() {
  return (

    <div className="box">
        <h1>LOGIN</h1>
       username : <br /><input type="text"
        placeholder="enter number or email"/>
       <br />
       Password : <br />
       <input type="password" placeholder="enter your password" />
    <br />
    <label>
    <input type="checkbox" />show password
    </label> <br />

    <button>Login</button><br />
       <a href="">forgot password?  </a>
          <br />
       <a href="">Create new account</a>
    </div>
  )
}
