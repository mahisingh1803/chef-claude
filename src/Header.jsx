import Logo from "./chef-claude-icon.png"
export default function Header(){
    return(
     <header className="header">
         <img className="logo" src={Logo} alt="Chef Claude logo" />
        <h1>Chef Claude</h1>
     </header>   
    )
}