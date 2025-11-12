function footer(parm){
    let div ={
        marginTop : "50px",
        backgroundColor: "black",
        height:"60px"
    }

    let p ={
        color :"white",
        paddingTop:"20px"
    }
    return(
        <div style={div}>
            <p style={p}>copyright DEVOFS202 – hbabi kaoutar – année 2024/2025 </p>
        </div>
    )
}
export default footer;