import Container from "@/components/ui/Container";
import { getStatsSection } from "@/lib/contentful/getStats";
import { getLucideIcon } from "@/lib/utils/getLucideIcon";
import StatBlock from "./StatBlock";

export default async function StatsSection() {
  const stats = await getStatsSection();

  if (!stats) return null; // or render fallback

  const { title, subtitle, statsItems } = stats;

  return (
    <section className="py-16 px-4 mb-48">
      <Container>
        <div className="bg-white/20 shadow-md rounded-md">
          {/* Title & Subtitle */}
          <div className="p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
            {subtitle && (
              <p className="text-lg md:text-xl text-dark-gray">{subtitle}</p>
            )}
          </div>

          {/* Stat Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-light-gray/50 border-t border-light-gray/50">
            {statsItems?.map((stat, idx) => {
              // Destructure fields explicitly and assert type for iconName, label, value
              const { iconName, label, value } = stat.fields as {
                iconName: string;
                label: string;
                value: string;
              };

              const IconComponent = getLucideIcon(iconName) as
                | React.ElementType
                | undefined;

              return (
                <StatBlock
                  key={stat.sys.id}
                  value={value}
                  label={label}
                  icon={
                    IconComponent ? (
                      <IconComponent className="w-8 h-8 text-main-blue mb-2" />
                    ) : null
                  }
                  index={idx}
                />
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
