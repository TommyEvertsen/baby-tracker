import Tracker from "@/app/components/tracker";

interface TrackerPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ name?: string }>;
}

const TrackerPage = async ({ params, searchParams }: TrackerPageProps) => {
  const { id } = await params;
  const { name } = await searchParams;

  return (
    <div className="trackerwrapper">
      <div className="tracker px-8 py-8 flex justify-center ">
        <Tracker babyId={Number(id)} babyName={name ?? ""} />
      </div>
    </div>
  );
};

export default TrackerPage;
