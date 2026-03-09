type Props = { params: { code: string } }

export default function TrackingPage({ params }: Props) {
  return (
    <main>
      <h1>Tracking: {params.code}</h1>
      {/* TODO: Fetch job from Supabase and show milestone timeline */}
    </main>
  )
}
