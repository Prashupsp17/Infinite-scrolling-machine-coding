import "./styles.css";
import { useState, useEffect } from "react";

export default function App() {
  const [memes, setMemes] = useState([]);
  console.log(memes);
  const [loading, setLoading] = useState(false);
  // document.body.scrollHeight;
  // window.scrollY;
  // window.innerHeight;
  // const url = `https://meme-api.com/gimme/20`;

  const fetchMemes = async () => {
    if (loading) return;
    try {
      setLoading(true);
      const res = await fetch(`https://meme-api.com/gimme/10`);

      if (!res.ok) {
        throw new Error(`res error ${res.status}`);
      }
      const data = await res.json();
      // console.log(data.memes);
      setLoading(false);
      setMemes((meme) => [...meme, ...data.memes]);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchMemes();

    window.addEventListener("scroll", windowScroll);

    return () => {
      window.removeEventListener("scroll", windowScroll);
    };
  }, []);

  const windowScroll = () => {
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight) {
      console.log(true);
      fetchMemes();
    } else {
      console.log(false);
    }
  };
  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <h2>Start editing to see some magic happen!</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)" }}>
        {memes &&
          memes.map((item, i) => {
            return (
              <div>
                <img
                  src={item.url}
                  loading="lazy"
                  width="70"
                  height="70"
                  alt={item.author}
                />
                <div>{item.title}</div>
              </div>
            );
          })}
      </div>
      {loading && <h1>...Loading</h1>}
    </div>
  );
}
