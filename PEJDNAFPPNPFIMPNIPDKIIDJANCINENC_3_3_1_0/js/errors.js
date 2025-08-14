var _this = this;
document.addEventListener("DOMContentLoaded", () => {
    function a(a, b) {
        const c = document.createElement("tr");
        c.className = "errors-row";
        const d = document.createElement("td");
        (d.innerHTML = new Date(a).toLocaleString()), c.appendChild(d);
        const e = document.createElement("td");
        return (e.innerHTML = b), c.appendChild(e), c;
    }
    document.getElementById("btn_clear").addEventListener("click", () => {
        confirm("Are you sure you want to delete all error message(s)?") &&
            c.clear().then(() => {
                b.innerHTML = "";
            });
    });
    const b = document.getElementById("errors"),
        c = new Storage({
            namespace: "errors",
            loaded: function (c) {
                Object.keys(c).forEach((d) => {
                    b.appendChild(a(parseInt(d, 10), c[d]));
                });
            }.bind(_this),
        });
});
