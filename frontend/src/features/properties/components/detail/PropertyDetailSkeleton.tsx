import { Container } from '@/components/ui/Container';

export function PropertyDetailSkeleton() {
  return (
    <div aria-hidden="true">
      <Container className="animate-pulse py-6 sm:py-10">
        <div className="h-4 w-1/2 rounded bg-montana-100" />
        <div className="mt-4 h-10 w-3/4 rounded bg-montana-100" />
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_22rem]">
          <div className="aspect-[4/3] rounded-2xl bg-montana-100 sm:aspect-[16/10]" />
          <div className="hidden h-80 rounded-2xl bg-montana-100 lg:block" />
        </div>
      </Container>
    </div>
  );
}
