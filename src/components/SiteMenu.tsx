// 右上のメニューボタンと、全画面のメニュー
// 開閉の状態を持つので、このサイトで唯一ブラウザで動くReactの部品(BaseLayoutでclient:load)
import { useState } from "react";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { sections, sectionUrl } from "@/data/sections";
import { cn } from "@/lib/utils";

const buttonPosition = "fixed top-(--spacing-header-gap) right-(--spacing-header-gap) z-40 size-(--spacing-header) rounded-full p-[5px] text-foreground transition-none focus-visible:ring-ring";
const iconSize = "size-[60%]";

export function SiteMenu() {
    const [open, setOpen] = useState(false);
    // リンクで移動する時は、スライドさせずにすぐ閉じる
    const [closeAtOnce, setCloseAtOnce] = useState(false);

    const handleOpenChange = (next: boolean) => {
        setCloseAtOnce(false);
        setOpen(next);
    };

    const handleLinkClick = () => {
        setCloseAtOnce(true);
        setOpen(false);
    };

    return (
        <Sheet open={open} onOpenChange={handleOpenChange}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="メニューを開く" className={cn(buttonPosition, "bg-background/85 hover:bg-background/85")}>
                    <Menu strokeWidth={1} className={iconSize} />
                </Button>
            </SheetTrigger>
            <SheetContent
                aria-describedby={undefined}
                showCloseButton={false}
                className={cn(
                    "block w-full max-w-none overflow-y-auto overscroll-contain border-0 shadow-none ease-in-out sm:max-w-none",
                    "data-[state=closed]:duration-200 data-[state=open]:duration-200 motion-reduce:animate-none!",
                    closeAtOnce && "data-[state=closed]:animate-none!",
                )}
            >
                <SheetTitle className="sr-only">メニュー</SheetTitle>
                <SheetClose asChild>
                    <Button variant="ghost" size="icon" aria-label="メニューを閉じる" className={cn(buttonPosition, "hover:bg-transparent")}>
                        <X strokeWidth={1} className={iconSize} />
                    </Button>
                </SheetClose>
                <nav aria-label="メインメニュー" className="mt-[calc(var(--spacing-header)+30px)] grid place-items-center px-gutter pb-10">
                    <ul className="grid gap-5">
                        {sections.map(({ id, main, sub }) => (
                            <li key={id} className="w-fit">
                                <a href={sectionUrl(id)} onClick={handleLinkClick} data-no-transition className="menu-link flex w-fit items-baseline gap-4">
                                    <span className="font-heading text-menu leading-[1.15] font-bold tracking-[-0.04em] font-stretch-[118%]">{main}</span>
                                    <span>{sub}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </SheetContent>
        </Sheet>
    );
}
