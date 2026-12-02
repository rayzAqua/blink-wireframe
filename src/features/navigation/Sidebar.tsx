import React, { useState } from "react";
import {
  Search,
  Building2,
  ShieldCheck,
  Users,
  Handshake,
  UserRound,
  Receipt,
  ChevronRight,
  FolderTree,
  FoldVertical,
  ArrowRightLeft,
  ChevronsUpDown,
  Globe,
  X,
} from "lucide-react";
import { useSelection, useWorkspace } from "../workspace";
import { ROLES } from "../../content/roles";
import { SECTIONS } from "../../content/sections";
import { ENVIRONMENTS } from "../../domain/environments";
import type { Flow, RoleId, Screen } from "../../domain/types";
import "./Sidebar.css";

const publicCount = (flow: Flow) =>
  flow.screens.filter(
    (s) => ENVIRONMENTS[s.environment].access === "public-link",
  ).length;

/** Globe for a public link page, arrows for the step from a link into the app. */
const AccessIcon: React.FC<{ screen: Screen }> = ({ screen }) => {
  const { access, accessLabel } = ENVIRONMENTS[screen.environment];
  if (access === "public-link") {
    return (
      <span className="wireframe-sidebar__access" title={accessLabel}>
        <Globe size={12} />
      </span>
    );
  }
  if (access === "transition") {
    return (
      <span className="wireframe-sidebar__access" title={accessLabel}>
        <ArrowRightLeft size={12} />
      </span>
    );
  }
  return null;
};

export const Sidebar: React.FC = () => {
  const { flows, activeFlow, activeScreen, selectFlow, selectScreen } =
    useSelection();
  const { isSidebarOpen, setIsSidebarOpen } = useWorkspace();
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Accordion state: only 1 domain group and 1 flow/initiative open at a time
  const [openGroupKey, setOpenGroupKey] = useState<string | null>(
    activeFlow.role,
  );
  const [openInitiativeId, setOpenInitiativeId] = useState<string | null>(
    activeFlow.id,
  );
  const [isAllExpanded, setIsAllExpanded] = useState<boolean>(false);

  const [previousFlowId, setPreviousFlowId] = useState(activeFlow.id);
  if (previousFlowId !== activeFlow.id) {
    setPreviousFlowId(activeFlow.id);
    setOpenGroupKey(activeFlow.role);
    setOpenInitiativeId(activeFlow.id);
  }

  const ROLE_ICONS: Record<RoleId, React.ReactNode> = {
    "karaoke-owner": <Building2 size={14} />,
    "blink-staff": <Users size={14} />,
    collaborator: <Handshake size={14} />,
    "blink-common": <UserRound size={14} />,
    cashier: <Receipt size={14} />,
    "blink-admin": <ShieldCheck size={14} />,
  };

  const domainGroups = ROLES.map((role) => ({
    key: role.id,
    label: role.label,
    icon: ROLE_ICONS[role.id],
    items: flows.filter((i) => i.role === role.id),
  }));

  // Accordion toggle for Domain Groups
  const handleGroupToggle = (groupKey: string) => {
    if (isAllExpanded) {
      setIsAllExpanded(false);
      setOpenGroupKey(openGroupKey === groupKey ? null : groupKey);
      return;
    }
    setOpenGroupKey((prev) => (prev === groupKey ? null : groupKey));
  };

  // Accordion toggle for Flows/Initiatives
  const handleInitiativeToggle = (initId: string, groupKey: string) => {
    if (openInitiativeId === initId) {
      // Toggle to close currently open card
      setOpenInitiativeId(null);
    } else {
      // Open this card and close any other open card
      setOpenInitiativeId(initId);
      setOpenGroupKey(groupKey);
      selectFlow(initId);
    }
  };

  // Toggle Collapse All / Expand All
  const handleToggleAll = () => {
    if (isAllExpanded) {
      setIsAllExpanded(false);
      setOpenGroupKey(null);
      setOpenInitiativeId(null);
    } else {
      setIsAllExpanded(true);
      setOpenGroupKey(null);
      setOpenInitiativeId(null);
    }
  };

  const filteredGroups = domainGroups.map((group) => ({
    ...group,
    items: group.items.filter((item) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.screens.some(
          (s) =>
            s.id.toLowerCase().includes(q) || s.title.toLowerCase().includes(q),
        )
      );
    }),
  }));

  return (
    <aside
      className={`wireframe-sidebar ${isSidebarOpen ? "wireframe-sidebar--open" : "wireframe-sidebar--closed"}`}
      aria-label="Danh mục luồng nghiệp vụ"
    >
      {/* Sidebar Header: Compact title & accordion controls */}
      <div className="wireframe-sidebar__header">
        <div className="wireframe-sidebar__header-left">
          <FolderTree size={14} style={{ color: "var(--color-primary)" }} />
          <span className="wireframe-sidebar__header-title">
            Danh Sách Luồng
          </span>
        </div>
        <div className="wireframe-sidebar__header-right">
          <button
            type="button"
            className="wireframe-sidebar__action-btn"
            onClick={handleToggleAll}
            title={isAllExpanded ? "Thu gọn tất cả" : "Mở rộng tất cả"}
            aria-label={isAllExpanded ? "Thu gọn tất cả" : "Mở rộng tất cả"}
          >
            {isAllExpanded ? (
              <FoldVertical size={13} />
            ) : (
              <ChevronsUpDown size={13} />
            )}
            <span>{isAllExpanded ? "Thu gọn" : "Tất cả"}</span>
          </button>
          <button
            type="button"
            className="wireframe-sidebar__close-btn"
            onClick={() => setIsSidebarOpen(false)}
            title="Đóng thanh điều hướng"
            aria-label="Đóng thanh điều hướng"
          >
            <X size={15} />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="wireframe-sidebar__search">
        <div className="wireframe-sidebar__search-inner">
          <Search
            size={14}
            style={{ color: "var(--color-text-muted)", flexShrink: 0 }}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm tên luồng nghiệp vụ..."
            className="wireframe-sidebar__search-input"
          />
        </div>
      </div>

      {/* Grouped Flows & Screen Tree */}
      <div className="wireframe-sidebar__content">
        {filteredGroups.map((group) => {
          if (group.items.length === 0) return null;
          const isSearching = !!searchQuery.trim();
          const isGroupOpen =
            isSearching || isAllExpanded || openGroupKey === group.key;

          return (
            <div key={group.key} className="wireframe-sidebar__group">
              {/* Group Category Header */}
              <button
                type="button"
                className={`wireframe-sidebar__group-title ${isGroupOpen ? "wireframe-sidebar__group-title--open" : ""}`}
                onClick={() => handleGroupToggle(group.key)}
                title="Nhấn để đóng/mở nhóm luồng này"
              >
                <span className="wireframe-sidebar__group-label">
                  <span className="wireframe-sidebar__group-icon">
                    {group.icon}
                  </span>
                  <span>{group.label}</span>
                </span>
                <ChevronRight
                  size={13}
                  className={`wireframe-sidebar__group-chevron ${isGroupOpen ? "wireframe-sidebar__group-chevron--open" : ""}`}
                />
              </button>

              {/* Flows under group (Clean & minimal) */}
              {isGroupOpen && (
                <div className="wireframe-sidebar__init-list">
                  {group.items.map((init, itemIndex) => {
                    const isCardOpen =
                      isSearching ||
                      isAllExpanded ||
                      openInitiativeId === init.id;
                    const isSelected = activeFlow.id === init.id;
                    const flowIndex =
                      flows.findIndex((i) => i.id === init.id) + 1;
                    const formattedIndex = String(flowIndex).padStart(2, "0");

                    const sectionLabel =
                      init.section &&
                      init.section !== group.items[itemIndex - 1]?.section
                        ? SECTIONS.find((sec) => sec.id === init.section)?.label
                        : undefined;

                    return (
                      <div
                        key={init.id}
                        className="wireframe-sidebar__init-card"
                      >
                        {sectionLabel && (
                          <div className="wireframe-sidebar__section">
                            {sectionLabel}
                          </div>
                        )}
                        {/* Flow Item - Displays numbered index and flow title */}
                        <button
                          type="button"
                          className={`wireframe-sidebar__init-item ${isSelected ? "wireframe-sidebar__init-item--active" : ""}`}
                          onClick={() =>
                            handleInitiativeToggle(init.id, group.key)
                          }
                          title={`Luồng ${formattedIndex}: ${init.title}`}
                        >
                          <div className="wireframe-sidebar__init-title-group">
                            <span className="wireframe-sidebar__init-index">
                              {formattedIndex}
                            </span>
                            <span className="wireframe-sidebar__init-text">
                              <span className="wireframe-sidebar__init-title">
                                {init.title}
                              </span>
                              {publicCount(init) > 0 && (
                                <span
                                  className="wireframe-sidebar__access-count"
                                  title="Số màn hình mở được bằng link công khai"
                                >
                                  {publicCount(init)} link công khai
                                </span>
                              )}
                            </span>
                          </div>
                          <ChevronRight
                            size={14}
                            className={`wireframe-sidebar__init-chevron ${isCardOpen ? "wireframe-sidebar__init-chevron--open" : ""}`}
                          />
                        </button>

                        {/* Screens under flow - Collapsible sub-tree */}
                        {isCardOpen && (
                          <div className="wireframe-sidebar__screens">
                            {init.screens.map((screen) => {
                              const isScreenActive =
                                isSelected && activeScreen.id === screen.id;
                              return (
                                <button
                                  key={screen.id}
                                  type="button"
                                  className={`wireframe-sidebar__screen-item ${isScreenActive ? "wireframe-sidebar__screen-item--active" : ""}`}
                                  onClick={() => {
                                    if (init.id === activeFlow.id) {
                                      selectScreen(screen.id);
                                    } else {
                                      selectFlow(init.id, screen.id);
                                    }
                                    if (openInitiativeId !== init.id) {
                                      setOpenInitiativeId(init.id);
                                      setOpenGroupKey(group.key);
                                    }
                                  }}
                                  title={`${screen.id} • ${screen.title}`}
                                >
                                  <span className="wireframe-sidebar__screen-code">
                                    {screen.id}
                                  </span>
                                  <span className="wireframe-sidebar__screen-title">
                                    {screen.title}
                                  </span>
                                  <AccessIcon screen={screen} />
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};
