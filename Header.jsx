function header(parms){
    let styleb = {
        display :"flex",
        justifyContent: "space-between"
    }
    let styleli = {
        display :"flex",
        gap :"50px",
        marginTop:"35px",
    }
    let h1 ={
        marginLeft : "20px"
    }

    let li ={
        listStyleType :"none",
    }

    let a ={
        textDecoration: "none",
        color :"black"
    }
    let button ={
        height:"30px",
        width : "80px",
        color:"white",
        backgroundColor: "rgba(151, 6, 241, 1)",
        border :"none",
        borderTopLeftRadius :"30px",
        borderBottomRightRadius :"30px",
    }
    let button1 ={
        height:"30px",
        width : "80px",
        marginRight : "20px",
        backgroundColor: "rgba(255, 255, 255, 1)",
        borderTopLeftRadius :"30px",
        borderBottomRightRadius :"30px",
    }
    let dibtn ={
        marginTop:"30px",
        display :"flex",
        gap :"30px",
    }
    return(
            <div style={styleb}>
                <h1 style={h1}>Logo</h1>
                <ul style={styleli}>
                    <li style={li}><a style={a} href="#Home">Home</a></li>
                    <li style={li}><a style={a} href="#About Us">About Us</a></li>
                    <li style={li}><a style={a} href="#Service">Service</a></li>
                    <li style={li}><a style={a} href="#Blog">Blog</a></li>
                </ul>
                <div style={dibtn}>
                <button style={button}>Sign in</button>
                <button style={button1}>Log in</button>
                </div>
            </div>
    )
}
export default header;