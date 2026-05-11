

type BackToTopProps = {
  scroll: boolean;
};

export default function BackToTop({ scroll }: BackToTopProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {scroll && (
        <a
          className="scroll-to-top"
          href="#top"
          onClick={handleClick}
        >
          <span className="scroll-top-inner">
              <span className="scroll-bar">
                  <span className="bar-inner"></span>
              </span>
              <span className="scroll-bar-text">
                  <i className="icon-arrow-up"></i>
              </span>
          </span>
        </a>
      )}
    </>
  );
}
