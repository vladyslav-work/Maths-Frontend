import React from "react";
import { CircularProgress, Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import TutorBox from "./TutorBox/TutorBox";
import { loadMore } from "../../../store/search";
import { ReactComponent as UnderCurve } from "../../../assets/images/undercurve.svg";

const ResultBox = () => {
  const dispatch = useDispatch();
  const { resultCount, results, loading } = useSelector(
    (state) => state.search
  );
  const loadedAll = resultCount >= results.length;

  const resultText =
    resultCount === 0
      ? ""
      : `Maths tutor${resultCount === 1 ? "" : "s"}`;

  return (
    <div className="result-box">
      {resultCount === 0 && (
        <div className="no-tutor">
          <div className="sub-title">No tutors Found</div>
          <UnderCurve />
        </div>
      )}
      <div className="name-box">
        <span style={{ fontSize: "18pt" }}>
          {resultCount > 0 && <><span className="blue">{resultCount}</span> {resultText}</>}
        </span>
      </div>
      <div className="search-box">
        {results.map((tutor, index) => (
          <TutorBox key={index} tutor={tutor} />
        ))}
      </div>
      {!loadedAll && (
        <div className="pagination-box">
          <Button
            type="button"
            variant="contained"
            size="small"
            style={{
              borderRadius: "50px",
              fontSize: "14pt",
              padding: "0.5rem 2rem",
            }}
            onClick={() => dispatch(loadMore())}
            className="clear"
          >
            {loading ? (
              <CircularProgress style={{ color: "white" }} size="2rem" />
            ) : (
              "Load more"
            )}
          </Button>
        </div>
      )}
    </div>
  );
};

export default ResultBox;
