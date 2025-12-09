export default function ClientLogos() {
  const clients = [
    { name: 'Microsoft', logo: 'Microsoft' },
    { name: 'Google', logo: 'Google' },
    { name: 'Salesforce', logo: 'Salesforce' },
    { name: 'HubSpot', logo: 'HubSpot' },
    { name: 'Slack', logo: 'Slack' },
    { name: 'Notion', logo: 'Notion' },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16 opacity-60">
          {clients.map((client) => (
            <div
              key={client.name}
              className="text-2xl font-bold text-gray-400 tracking-tight"
            >
              {client.logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
