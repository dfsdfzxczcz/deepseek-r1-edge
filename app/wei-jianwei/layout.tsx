import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '魏建伟医生 - 中南大学湘雅二医院',
  description: '中南大学湘雅二医院骨科（手显微专科）魏建伟医生在线挂号指引',
  keywords: '魏建伟,湘雅二医院,骨科,手显微外科,在线挂号',
};

export default function WeiJianweiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
