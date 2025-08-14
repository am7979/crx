document.addEventListener("DOMContentLoaded", () => {
    function a(a, c) {
        const d = document.createElement("tr");
        d.className = "videos-row";
        const e = document.createElement("td"),
            f = document.createElement("input");
        (f.name = "check"), (f.value = a), (f.type = "checkbox"), f.addEventListener("change", b), e.appendChild(f), d.appendChild(e);
        const g = document.createElement("td"),
            h = document.createElement("img");
        (h.src = c.icon && c.icon.length ? c.icon : "img/chrome.png"), g.appendChild(h);
        const i = document.createElement("a");
        (i.href = `preview.html#${a}`), (i.target = "_blank"), (i.innerHTML = c.title), g.appendChild(i), d.appendChild(g);
        const j = document.createElement("td");
        (j.innerHTML = formatSeconds(Math.round(c.duration / 1e3))), d.appendChild(j);
        const k = document.createElement("td");
        (k.innerHTML = formatBytes(c.size)), d.appendChild(k);
        const l = document.createElement("td");
        return (l.innerHTML = c.startTime ? new Date(c.startTime).toLocaleString() : ""), d.appendChild(l), d;
    }
    function b(a) {
        if (!a.target.checked) i.checked = !1;
        else {
            const a = document.getElementsByName("check");
            let b = !0;
            a.forEach((a) => {
                a.checked || (b = !1);
            }),
                b && (i.checked = !0);
        }
    }
    function c(a) {
        const b = document.getElementsByName("check");
        b.forEach((b) => {
            b.checked = a;
        });
    }
    const d = chrome.runtime.getBackgroundPage(),
        e = document.getElementById("videos"),
        f = d.Records.getAll();
    Object.keys(f).forEach((b) => {
        e.appendChild(a(b, f[b]));
    });
    let g;
    const h = window.requestFileSystem || window.webkitRequestFileSystem;
    h(window.PERSISTENT, 0, (a) => {
        g = a;
    });
    const i = document.getElementById("checkAll");
    i.addEventListener("change", (a) => {
        c(a.target.checked);
    });
    const j = document.getElementById("btnDelete");
    j.addEventListener("click", function () {
        const a = document.querySelectorAll("input[name=check]:checked");
        0 === a.length ||
            (confirm("Are you sure you want to delete selected video(s)?") &&
                (a.forEach((a) => {
                    if (a.value) {
                        const b = f[a.value];
                        b &&
                            (b.filename &&
                                g.root.getFile(b.filename, {}, (a) => {
                                    a.remove(() => {});
                                }),
                            d.Records.remove(a.value, !1));
                    }
                }),
                d.Records.save().then(d.updateBadge),
                window.location.reload()));
    });
});
