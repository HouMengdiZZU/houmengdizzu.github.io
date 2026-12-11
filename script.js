*{box-sizing:border-box}:root{--blue:#315f8c;--ink:#202a36;--muted:#657181;--line:#e1e7ee}
html{scroll-behavior:smooth;scroll-padding-top:82px}body{margin:0;color:var(--ink);font:16px/1.75 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,"Noto Sans",sans-serif}
a{color:var(--blue);text-decoration:none}a:hover{text-decoration:underline}.wrap{width:min(1160px,calc(100% - 48px));margin:auto}
.site-header{position:sticky;top:0;z-index:10;background:#ffffffef;border-bottom:1px solid var(--line);backdrop-filter:blur(10px)}
.nav-row{min-height:70px;display:flex;align-items:center;justify-content:space-between;gap:20px}.brand{display:flex;align-items:center;gap:10px;color:var(--ink);font-weight:700}.brand:hover{text-decoration:none}.brand b{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--blue);color:white;font:700 20px Georgia}.brand small{display:block;color:var(--muted);font-size:12px;font-weight:500}
nav{display:flex;align-items:center;gap:28px}nav a{color:#465365;font-size:15px;font-weight:600}.lang,.menu{border:1px solid var(--line);background:#f2f6fb;color:var(--blue);padding:8px 15px;border-radius:22px;cursor:pointer}.menu{display:none}
.hero{display:grid;grid-template-columns:270px 1fr;gap:42px;align-items:center;padding-top:50px;padding-bottom:48px;border-bottom:1px solid var(--line)}
.portrait{
  width:220px;
  height:220px;
  border-radius:12px;
  overflow:hidden;
  background:#f4f6f8;
  border:1px solid var(--line);
}
.portrait img{
  width:100%;
  height:100%;
  object-fit:cover;
  display:block;
}
portrait img{width:100%;height:100%;object-fit:cover;display:block}
.eyebrow{color:var(--blue);font-size:12px;letter-spacing:.14em;font-weight:700;margin:0 0 8px}h1{font-size:42px;line-height:1.25;margin:0 0 20px}h1 span{font-size:.52em;color:#788391;font-weight:500;margin-left:8px}
.intro p{margin:9px 0;color:var(--muted);font-size:17px}.intro strong{display:inline-block;min-width:90px;color:#354256;font-size:15px}.pill{display:inline-block;margin-top:14px;padding:8px 16px;background:#edf3fa;border-radius:22px;font-size:14px;font-weight:600}
.section{padding:42px 0 50px}.shaded{background:#f7f9fb}header{display:flex;align-items:center;gap:14px;border-bottom:2px solid var(--blue);padding-bottom:12px;margin-bottom:24px}header i{font:italic 15px Georgia;color:#8793a1}h2{font-size:27px;line-height:1.3;margin:0}
.news{display:flex;gap:24px;align-items:baseline}.news time{color:#8793a1;white-space:nowrap}.news p{margin:0;color:#4e5a69;font-size:17px}
.research-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}.research-card{display:grid;grid-template-columns:170px 1fr;gap:18px;padding:15px;background:white;border:1px solid var(--line);border-radius:8px;align-items:center}
.placeholder{min-height:150px;display:grid;place-items:center;text-align:center;padding:12px;background:linear-gradient(140deg,#edf1f5,#fafbfd);border:1px dashed #bdc9d6;border-radius:5px;color:#8793a1;font-size:13px}
.research-card small,.project-grid small{color:#8995a3;font-size:13px}.research-card h3{font-size:17px;line-height:1.4;margin:6px 0;color:#294f77}.research-card p{font-size:14px;line-height:1.6;color:var(--muted);margin:0}
.note{font-size:14px;color:#788391;margin:-8px 0 18px}.pubs{list-style:none;padding:0;margin:0}.pubs li{display:grid;grid-template-columns:48px 1fr 90px;gap:16px;padding:15px 0;border-bottom:1px solid #e8ecf0;align-items:start}.pubs time,.pubs b{font-size:14px;color:#7c8794}.pubs b{text-align:right;font-weight:500;white-space:nowrap}.pubs h3{font-size:15px;line-height:1.5;margin:0 0 4px;color:#27384b}.pubs p,.pubs em{font-size:13px;line-height:1.5;color:#6b7785;margin:0}.pubs p{margin-bottom:2px}
.project-grid{display:grid;grid-template-columns:1fr 1fr;gap:15px}.project-grid article{padding:20px 22px;background:white;border:1px solid var(--line);border-left:4px solid var(--blue);border-radius:7px}.project-grid h3{font-size:18px;margin:6px 0 0;color:#2b4058}
footer{border-top:1px solid var(--line);padding:20px 0;color:#7d8997;font-size:13px}
@media(max-width:850px){.research-card{grid-template-columns:130px 1fr}.hero{grid-template-columns:230px 1fr;gap:28px}}
@media(max-width:650px){.wrap{width:calc(100% - 34px)}.nav-row{flex-wrap:wrap;padding:10px 0}.menu{display:block;margin-left:auto}nav{display:none;width:100%;flex-wrap:wrap;gap:15px;padding:8px 0}nav.open{display:flex}.hero{grid-template-columns:1fr;padding:30px 0;gap:20px}.portrait{width:180px;height:210px}h1{font-size:35px}.section{padding:32px 0 38px}h2{font-size:24px}.research-grid,.project-grid{grid-template-columns:1fr}.research-card{grid-template-columns:115px 1fr;padding:11px;gap:12px}.placeholder{min-height:135px;font-size:12px}.research-card h3{font-size:15px}.research-card p{font-size:13px}.pubs li{grid-template-columns:40px 1fr;gap:10px}.pubs b{grid-column:2;text-align:left}.news{gap:13px;align-items:flex-start}.news p{font-size:16px}}
