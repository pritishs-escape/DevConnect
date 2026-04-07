import BrandLogo from "../BrandLogo";

interface LogoProps {
  showIcon?: boolean;
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ showIcon = true, showText }) => {
  return (
    <div className="relative z-20 flex items-center text-lg font-medium gap-md">
      {(showIcon || showText) && <BrandLogo type="light" />}
    </div>
  );
};

export default Logo;
