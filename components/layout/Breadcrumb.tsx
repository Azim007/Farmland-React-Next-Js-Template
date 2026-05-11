import Link from "next/link";

interface BreadcrumbProps {
  breadcrumbTitle: string;
  breadcrumbTitleTwo?: string; // made optional for flexibility
  breadcrumbTitleThree?: string; // made optional for flexibility
}

export default function Breadcrumb({
  breadcrumbTitle,
  breadcrumbTitleTwo,
  breadcrumbTitleThree,
}: BreadcrumbProps) {
  return (

    <section className="breadcrumb-style1">
      <div className="breadcrumb-style1-bg" style={{ backgroundImage: "url(/assets/images/breadcrumb/breadcrumb-1.jpg)" }}>
          <div className="breadcrumb-style1-bg__overlay"></div>
      </div>
      <div className="container">
          <div className="inner-content">
              <div className="title">
                  <h2>{breadcrumbTitle}</h2>
                  <p>Rooted in Tradition, Growing for the Future.</p>
              </div>
              <div className="breadcrumb-menu">
                  <ul className="clearfix">
                    <li>
                      <Link href="/">Home</Link>
                    </li>

                    {breadcrumbTitleThree && (
                      <>
                        <li><span className="icon-arrow"></span></li>
                        <li>{breadcrumbTitleThree}</li>
                      </>
                    )}

                    {breadcrumbTitleTwo && (
                      <>
                        <li><span className="icon-arrow"></span></li>
                        <li className="active">{breadcrumbTitleTwo}</li>
                      </>
                    )}
                  </ul>
              </div>
          </div>
      </div>
  </section>
  );
}
