"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "@/app/assets/images/logo.png";
import { navigation } from "@/lib/navigation";
import { AppIcon } from "@/components/icons";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="brand-mark">
        <span className="brand-mark__icon brand-mark__icon--image">
          <Image src={logo} alt="Telkomsel logo" className="brand-logo" priority />
        </span>
        <div>
          <strong>OMS</strong>
          <p>Monitoring</p>
        </div>
      </div>

      <nav>
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-link${isActive ? " active" : ""}`}
            >
              <AppIcon type={item.icon} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
