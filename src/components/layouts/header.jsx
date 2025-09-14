import React from "react";
import logo from "../../assets/images/logo.png"
import "../../styles/header.scss"
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="header">
        <div className="container">
           <div className="header-box">
             <div class="scroll" style={{ marginTop: "-30px", marginBottom: "20px", marginRight: "0px", marginLeft: "-40px", padding: "10px" }}>
                <div class="content1" style={{ textAlign: "center" }}>
                    <div style={{ height: "100%", width: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>

                        <img src="logo.png" width={"80px"} height={"100px"}
                            style={{ display: "inline-block", marginRight: "30px", }} />
                        <div>
                          <h2 class="text" data-text="Cyberkent 3.0" style={{ display: "inline-block", marginLeft: "0px", paddingLeft: "96px", fontFamily: "Jura,sans-serif" }}>
                            Cyberkent 3.0
                        </h2>
                         <h2 class="text2" data-text="" style={{ display: "block", marginLeft: "180px", paddingTop: "10px", fontFamily: "Jura,sans-serif", fontSize:"30px" }}>
                             Xaritasi
                        </h2>
                        </div>
                                           
                    </div>
                  </div>

            </div>
           </div>
        </div>
    </header>
  );
};

export default Header;
