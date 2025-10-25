 // Using Javascript
        // var heading = document.createElement("h1");
        // heading.innerHTML="Hello I am From Namaste React";
        // var root =  document.getElementById("root");
        // root.appendChild(heading);

        /*
        <div id="parent">
            <div id="child">
             <h1>Hi From H1</h1>
             <h2>Hi From H2</h2>
            </div>
        </div>
        */

        const parent = React.createElement("div",{id:"parent"},[
            React.createElement("div",{id:"child"},[
                React.createElement("h1",{},"Hi From H1"),
                React.createElement("h2",{},"Hi From H2")
            ])
        ])

        console.log(parent); //object
        // const heading = React.createElement("h1",{id:"heading"},"Hello From Namate React");
        const root = ReactDOM.createRoot(document.getElementById("root"));
        root.render(parent);