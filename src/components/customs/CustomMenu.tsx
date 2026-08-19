import { Link, useLocation } from "react-router"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "../ui/navigation-menu"

export const CustomMenu = () => {
  const { pathname } = useLocation();

  return (
    <NavigationMenu>
      <NavigationMenuList>
        {/*HOME*/}
        <NavigationMenuItem>
          <NavigationMenuLink
            active={"/" === pathname}
            className='data-active:!bg-slate-200 p-2'
            render={<Link to="/">Home</Link>} 
          />
        </NavigationMenuItem>
        {/*SEARCH*/}
        <NavigationMenuItem>
          <NavigationMenuLink 
            active={"/search" === pathname}
            className='data-active:!bg-slate-200 p-2'
            render={<Link to="/search">Busca Superheroes</Link>} 
          />
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};