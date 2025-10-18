import { PrivyClient } from '@privy-io/server-auth';
import { cookies } from 'next/headers';
import Image from 'next/image';
import { RedirectType, redirect } from 'next/navigation';
import LoginButton from '@/components/loginButton';

export default async function Home() {
  const cookieStore = await cookies();
  const privyAuthToken = cookieStore.get('privy-token');

  if (privyAuthToken) {
    const client = new PrivyClient(
      process.env.NEXT_PUBLIC_PRIVY_APP_ID as string,
      process.env.PRIVY_APP_SECRET as string
    );

    try {
      await client.verifyAuthToken(privyAuthToken.value);
      redirect('/dashboard', RedirectType.replace);
    } catch (e) {
      // Do something else
      console.error(e);
    }
  }

  return (
    <div className='grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]'>
      <main className='flex flex-col gap-[32px] row-start-2 items-center sm:items-start'>
        <div className='flex gap-4 items-center flex-col sm:flex-row'>
          <LoginButton />
        </div>
      </main>
    </div>
  );
}
