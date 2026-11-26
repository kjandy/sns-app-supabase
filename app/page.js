import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen items-center justify-center p-4">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>shadcn/ui の準備ができました</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Button>ボタン</Button>
            <Button variant="outline">アウトライン</Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
