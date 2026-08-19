export function ComingSoon({ title }: { title: string }) {
  return (
    <div className="flex-1 flex items-center justify-center p-10">
      <div className="max-w-[360px] text-center">
        <div className="w-10 h-10 rounded-[10px] bg-[#f3f2ef] text-[#a3a29c] flex items-center justify-center mx-auto mb-3 text-[16px]">
          ⚒
        </div>
        <div className="text-[13.5px] font-semibold mb-[5px]">{title}</div>
        <div className="text-[12.5px] text-[#8a8983] leading-[1.6]">
          This part of ServiceFlow is on the way in the next update.
        </div>
      </div>
    </div>
  );
}
