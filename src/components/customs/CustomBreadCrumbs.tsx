import { Link } from "react-router";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "../ui/breadcrumb";

interface BreadCrumb{
  label:string;
  to:string;
}

interface Props {
  currentPage:string;
  breadCrumbs?:BreadCrumb[];
}

export const CustomBreadCrumbs = ({currentPage, breadCrumbs}:Props) => {
  return (
    <Breadcrumb className="my-5">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link to="/">Inicio</Link>}></BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        {
          breadCrumbs?.map((crumb) => (
            <>
              <BreadcrumbItem key={crumb.label}>
                <BreadcrumbLink render={<Link to={crumb.to}>{crumb.label}</Link>}></BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </>
        ))
        }
        <BreadcrumbItem>
          <BreadcrumbLink className="text-black">{currentPage}</BreadcrumbLink>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
};