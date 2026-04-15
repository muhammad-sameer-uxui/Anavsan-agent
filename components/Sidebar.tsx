
import React, { useEffect, useRef, useState, useMemo } from 'react';
import { NAV_GROUPS, NAV_ITEMS_BOTTOM } from '../constants';
import { Page, NavItem as NavItemType, NavSubItem, UserRole, SubscriptionPlan } from '../types';
import { IconChevronRight } from '../constants';

import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SidebarProps {
  activePage: Page;
  setActivePage: (page: Page, subPage?: string) => void;
  isOpen: boolean;
  onToggleSidebar: () => void;
  activeSubPage?: string;
  isOverlayMode?: boolean;
  userRole?: UserRole;
  subscriptionPlan?: SubscriptionPlan;
  hasAccounts?: boolean;
}

const NavItem: React.FC<{ 
    item: NavItemType, 
    isActive: boolean,
    expanded: boolean,
    onToggle: () => void,
    onClick: (page: Page, subPage?: string) => void,
    activeSubPage?: string,
}> = ({ item, isActive, expanded, onToggle, onClick, activeSubPage }) => {
    
    const hasSubItems = item.subItems && item.subItems.length > 0;

    const handleParentClick = (e: React.MouseEvent) => {
        e.preventDefault();
        if (hasSubItems) {
            onToggle();
        } else {
            onClick(item.name);
        }
    };

    return (
        <li>
            <button
                onClick={handleParentClick}
                className={`w-full group relative flex items-center justify-between text-sm px-4 py-2.5 transition-all duration-200
                    ${isActive 
                        ? 'bg-[#F5F2FF] text-[#6A38EB] font-bold' 
                        : 'text-[#374151] font-medium hover:bg-[#F9FAFB]'}
                `}
                aria-expanded={expanded}
            >
                {/* Active vertical bar */}
                {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#6A38EB]" />
                )}
                
                <div className="flex items-center">
                    <item.icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-[#6A38EB]' : 'text-[#6B7280]'}`} />
                    <span className="ml-3 whitespace-nowrap">{item.name}</span>
                </div>
                {hasSubItems && (
                    <IconChevronRight className={`h-4 w-4 text-[#9CA3AF] transition-transform duration-200 ${expanded ? 'rotate-90' : ''}`} />
                )}
            </button>

            {hasSubItems && (
                <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${expanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                    <ul className="space-y-0.5 py-1">
                        {item.subItems?.map(subItem => {
                            const isSubActive = isActive && activeSubPage === subItem.name;
                            
                            return (
                                <li key={subItem.name}>
                                    <button
                                        onClick={() => onClick(item.name, subItem.name)}
                                        className={`w-full text-left pl-[44px] pr-4 py-1.5 text-[13px] transition-all whitespace-nowrap
                                            ${isSubActive 
                                                ? 'text-[#6A38EB] font-bold' 
                                                : 'text-[#6B7280] font-medium hover:text-[#374151] hover:bg-[#F9FAFB]'}
                                        `}
                                    >
                                        {subItem.name}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </li>
    );
};

const CompactNavItem: React.FC<{
    item: NavItemType,
    isActive: boolean,
    onClick: (page: Page) => void,
}> = ({ item, isActive, onClick }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <li 
            className="relative flex justify-center"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <button
                onClick={(e) => {
                    e.preventDefault();
                    onClick(item.name);
                }}
                className={`group relative flex justify-center items-center h-10 w-10 rounded-lg transition-colors
                    ${isActive ? 'bg-[#F0EAFB] text-primary' : 'text-text-secondary hover:bg-surface-hover hover:text-primary'}
                    focus:outline-none focus:ring-2 focus:ring-primary
                `}
                aria-label={item.name}
            >
                <item.icon className="h-5 w-5" />
            </button>

            {isHovered && (
                <div className="absolute left-full ml-2 bg-surface rounded-md shadow-lg border border-border-light px-3 py-1.5 z-50 whitespace-nowrap">
                    <span className="text-sm font-medium text-text-primary">{item.name}</span>
                </div>
            )}
        </li>
    );
};

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, isOpen, onToggleSidebar, activeSubPage, isOverlayMode = false, userRole = 'Admin', subscriptionPlan = 'Trial', hasAccounts = false }) => {
    const [expandedItem, setExpandedItem] = useState<string | null>(null);
    const [tempExpanded, setTempExpanded] = useState(false);
    const sidebarRef = useRef<HTMLDivElement>(null);

    const filteredGroups = useMemo(() => {
        return NAV_GROUPS.map(group => ({
            ...group,
            items: group.items.map(item => {
                let filteredItem = { ...item };
                
                // Role-based filtering for sub-items
                if (filteredItem.subItems) {
                    let subItems = [...filteredItem.subItems];
                    
                    if (userRole === 'DataEngineer') {
                        subItems = subItems.filter(si => si.name !== 'Billing');
                    }
                    
                    if (subscriptionPlan === 'Individual') {
                        subItems = subItems.filter(si => si.name !== 'Team consumption');
                    }
                    
                    filteredItem.subItems = subItems;
                }
                
                return filteredItem;
            })
        }));
    }, [userRole, subscriptionPlan]);

    const filteredBottomItems = useMemo(() => {
        return NAV_ITEMS_BOTTOM.map(item => {
            let filteredItem = { ...item };
            
            if (filteredItem.subItems) {
                let subItems = [...filteredItem.subItems];
                
                if (userRole === 'DataEngineer') {
                    subItems = subItems.filter(si => si.name !== 'Billing');
                }
                
                if (subscriptionPlan === 'Individual') {
                    subItems = subItems.filter(si => si.name !== 'Team consumption');
                }
                
                filteredItem.subItems = subItems;
            }
            
            return filteredItem;
        });
    }, [userRole, subscriptionPlan]);

    useEffect(() => {
        const allItems = [...NAV_GROUPS.flatMap(g => g.items), ...NAV_ITEMS_BOTTOM];
        const parentItem = allItems.find(i => i.name === activePage);
        if (parentItem && parentItem.subItems && parentItem.subItems.length > 0) {
            setExpandedItem(activePage);
        }
    }, [activePage]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if ((tempExpanded || isOverlayMode) && sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
                if (isOverlayMode) onToggleSidebar();
                else setTempExpanded(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [tempExpanded, isOverlayMode, onToggleSidebar]);

    const handleItemClick = (page: Page, subPage?: string) => {
        const allItems = [...NAV_GROUPS.flatMap(g => g.items), ...NAV_ITEMS_BOTTOM];
        const item = allItems.find(i => i.name === page);
        const hasSubItems = item?.subItems && item.subItems.length > 0;

        if (!isOverlayMode && !isOpen && !tempExpanded && hasSubItems && !subPage) {
            setTempExpanded(true);
            setExpandedItem(page);
            return; 
        }

        // Auto-collapse logic: if clicking a non-expandable item, collapse all
        if (!hasSubItems) {
            setExpandedItem(null);
        }

        setActivePage(page, subPage);
        
        if (tempExpanded) {
            setTempExpanded(false);
        }

        if (window.innerWidth < 768 || isOverlayMode) {
            onToggleSidebar();
        }
    }

    const handleToggleExpand = (itemName: string) => {
        setExpandedItem(prev => prev === itemName ? null : itemName);
    };

    const isExpanded = isOverlayMode ? isOpen : (isOpen || tempExpanded);

    const NavigationContent = () => (
        <nav className="flex flex-col h-full overflow-y-auto overflow-x-hidden bg-white border-r border-[#E5E7EB]">
            <div className="flex-1 py-6 space-y-1 px-3">
                {filteredGroups.map((group) => (
                    <div key={group.title} className="space-y-1">
                        <ul className="space-y-1">
                            {group.items.map((item) => {
                                const isParentActive = activePage === item.name;
                                const isChildActive = item.subItems?.some(s => s.name === activePage);
                                const isActive = isParentActive || isChildActive;

                                return isExpanded ? (
                                    <NavItem
                                        key={item.name}
                                        item={item}
                                        isActive={isActive}
                                        expanded={expandedItem === item.name}
                                        onToggle={() => handleToggleExpand(item.name)}
                                        onClick={handleItemClick}
                                        activeSubPage={activeSubPage}
                                    />
                                ) : (
                                    <CompactNavItem
                                        key={item.name}
                                        item={item}
                                        isActive={isActive}
                                        onClick={(p) => handleItemClick(p)}
                                    />
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Bottom Navigation Items */}
            <div className="py-4 space-y-1 px-3 border-t border-[#E5E7EB]">
                {filteredBottomItems.map((item) => {
                    const isParentActive = activePage === item.name;
                    const isChildActive = item.subItems?.some((s: any) => s.name === activePage);
                    const isActive = isParentActive || isChildActive;

                    return isExpanded ? (
                        <NavItem
                            key={item.name}
                            item={item}
                            isActive={isActive}
                            expanded={expandedItem === item.name}
                            onToggle={() => handleToggleExpand(item.name)}
                            onClick={handleItemClick}
                            activeSubPage={activeSubPage}
                        />
                    ) : (
                        <CompactNavItem
                            key={item.name}
                            item={item}
                            isActive={isActive}
                            onClick={(p) => handleItemClick(p)}
                        />
                    );
                })}
            </div>
        </nav>
    );

    if (isOverlayMode) {
        return (
            <div className={`fixed inset-0 z-[45] transition-all duration-300 ${isOpen ? 'visible' : 'invisible'}`} role="dialog" aria-modal="true">
                <div className={`absolute inset-0 bg-black/30 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0'}`} onClick={onToggleSidebar} />
                <aside 
                    ref={sidebarRef}
                    className={`absolute top-12 bottom-0 left-0 w-64 bg-surface shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col h-[calc(100vh-3rem)]`}
                >
                    <NavigationContent />
                </aside>
            </div>
        );
    }

    return (
        <>
            {/* Mobile/Tablet Drawer */}
            <div className={`md:hidden fixed inset-0 z-[50] transition-all duration-300 ${isOpen ? 'visible' : 'invisible'}`} role="dialog" aria-modal="true">
                <div className={`absolute inset-0 bg-black/50 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0'}`} onClick={onToggleSidebar} />
                <aside className={`absolute top-0 bottom-0 left-0 w-64 bg-surface shadow-xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col h-full`}>
                    <NavigationContent />
                </aside>
            </div>

            {/* Normal Inline Sidebar */}
            <div className={`hidden md:block flex-shrink-0 transition-[width] duration-300 relative ${isOpen ? 'w-64' : 'w-16'}`}>
                <aside ref={sidebarRef} className={`bg-surface flex flex-col h-full transition-all duration-300 ease-in-out ${tempExpanded ? 'absolute top-0 left-0 bottom-0 w-64 z-50 shadow-2xl' : 'w-full'}`}>
                    <NavigationContent />
                </aside>
            </div>
        </>
    );
};

export default Sidebar;
