import { Button } from "./Button";

export const ButtonShowcase = () => {
  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {/* Hero Section */}
      <div className="bg-black w-[500px] rounded-xl p-8 shadow-xl">
        <h2 className="text-lg font-semibold text-white mb-4">Hero Button</h2>
        <Button showHeroIcon>
          <span className="text-2xl">Let&apos;s Build</span>
        </Button>
      </div>

      {/* Light Buttons */}
      <div className="bg-white rounded-xl p-8 shadow-xl">
        <h2 className="text-lg font-semibold text-black mb-4">
          Light Theme Buttons
        </h2>
        <div className="space-y-4">
          <Button variant="primary" theme="light">
            Primary Light
          </Button>
          <Button variant="secondary" theme="light">
            Secondary Light
          </Button>
          <Button disabled variant="primary" theme="light">
            Disabled
          </Button>
        </div>
      </div>

      {/* Dark Buttons */}
      <div className="bg-black rounded-xl p-8 shadow-xl">
        <h2 className="text-lg font-semibold text-white mb-4">
          Dark Theme Buttons
        </h2>
        <div className="space-y-4">
          <Button variant="primary" theme="dark">
            Primary Dark
          </Button>
          <Button variant="secondary" theme="dark">
            Secondary Dark
          </Button>
          <Button disabled variant="primary" theme="dark">
            Disabled
          </Button>
        </div>
      </div>
    </div>
  );
};
