import {
  IconBrandGithub,
  IconBrandPatreon,
  IconBrandPaypal,
  IconStarFilled,
  IconBrandFacebook,
} from "@tabler/icons-react";

const Icon = ({ name }: { name: string }) => {
  switch (name) {
    case "github":
      return <IconBrandGithub size={64} className="m-auto" />;
    case "patreon":
      return <IconBrandPatreon size={64} className="m-auto" />;
    case "paypal":
      return <IconBrandPaypal size={64} className="m-auto" />;
    default:
      return null;
  }
};

const Payment = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => {
  return (
    <li className="m-3">
      <a href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    </li>
  );
};

const Footer = () => {
  return (
    <footer className="list-footer text-center">
      <h3>Susține-mă:</h3>
      <ul className="grid grid-cols-1 md:grid-cols-3 justify-center">
        <Payment href="https://www.paypal.biz/silviubogan">
          Donează/plătește prin{" "}
          <strong>
            <Icon name="paypal" /> PayPal
          </strong>
        </Payment>
        <Payment href="https://patreon.com/SilviuBogan?utm_medium=unknown&utm_source=join_link&utm_campaign=creatorshare_creator&utm_content=copyLink">
          Susține-mă pe{" "}
          <strong>
            <Icon name="patreon" /> Patreon
          </strong>
        </Payment>
        <Payment href="https://github.com/sponsors/silviubogan">
          Donează/plătește prin{" "}
          <strong>
            <Icon name="github" /> GitHub Sponsors
          </strong>{" "}
          <br />
          (o dată sau lunar)
        </Payment>
      </ul>
      <p>
        Puteți lua legătura cu mine{" "}
        <a href="https://www.facebook.com/lprAqjj87310luLXY88V">
          <IconBrandFacebook size={32} className="inline" /> pe Facebook
        </a>{" "}
        pentru păreri, ajutor ori un site de Internet.
      </p>
      <p>
        Raportați probleme ale site-ului (și dați-mi{" "}
        <IconStarFilled size={32} className="inline" /> steluță!){" "}
        <a href="https://github.com/silviubogan/home/issues/new">
          <IconBrandGithub size={32} className="inline" /> pe GitHub
        </a>
        .
      </p>
      <p>© 2025-2026 Silviu Bogan</p>
    </footer>
  );
};

export default Footer;
