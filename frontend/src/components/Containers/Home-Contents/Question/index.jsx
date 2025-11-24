import { useEffect, useRef, useState } from "react";

const Question = ({ i, index }) => {
  const contentRef = useRef(null);
  const [height, setHeight] = useState("0px");
  const [arrow, setArrow] = useState(null);
  const isOpen = arrow === index;

  useEffect(() => {
    if (isOpen && contentRef.current) {
      setHeight(`${contentRef.current.scrollHeight}px`);
    } else {
      setHeight("0px");
    }
  }, [isOpen]);

  return (
    <div className="home-10">
      <h3>
        {i.question}
        {isOpen ? (
          <i
            onClick={() => setArrow(null)}
            className="fa-solid fa-angle-up"
          ></i>
        ) : (
          <i
            onClick={() => setArrow(index)}
            className="fa-solid fa-angle-down"
          ></i>
        )}
      </h3>

      <div
        style={{
          // maxHeight: isOpen ? height : "0px",
          height: height,
          overflow: "hidden",
          transition: "height 0.4s ease",
        }}
      >
        <p
          ref={contentRef}
          className="home-4-10"
          style={{
            padding: "10px",
            height: height,
            overflow: "hidden",
            transition: "height 0.4s ease",
          }}
        >
          {i.answer.map((it) => {
            return (
              <>
                <p>{it.intro}</p>
                <p>
                  {it.id}
                  {it.text}
                </p>
              </>
            );
          })}
        </p>
      </div>
    </div>
  );
};

export default Question;
