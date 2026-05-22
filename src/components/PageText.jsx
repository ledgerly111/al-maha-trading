import {
  BadgeDollarSign,
  BriefcaseBusiness,
  Calculator,
  ClipboardList,
  Crown,
  Droplet,
  Handshake,
  HardHat,
  IdCard,
  Megaphone,
  PackageCheck,
  PackageSearch,
  ShieldCheck,
  ShoppingCart,
  Store,
  Truck,
  Users,
  Wrench,
} from 'lucide-react';

const orgIconMap = [
  { match: 'MANAGING DIRECTOR', Icon: Crown },
  { match: 'HR&ADMIN MANAGER', Icon: Users },
  { match: 'FIANACE MANAGER', Icon: Calculator },
  { match: 'MARKETIN& SALES MANAGER', Icon: Megaphone },
  { match: 'MAINTANCE MANAGER', Icon: Wrench },
  { match: 'ACCOUNTS OFFICER', Icon: BadgeDollarSign },
  { match: 'ADMIN OFFICER', Icon: IdCard },
  { match: 'BDO”S', Icon: Handshake },
  { match: 'BDO"S', Icon: Handshake },
  { match: 'SALES INCHARGE', Icon: BriefcaseBusiness },
  { match: 'WORKSHOP SUPERVISOR', Icon: HardHat },
  { match: 'PRO', Icon: ShieldCheck },
  { match: 'PURCHASE MANAGER', Icon: ShoppingCart },
  { match: 'PURCHASE IN CHARGE', Icon: ClipboardList },
  { match: 'STORE KEEPER', Icon: Store },
];

function getOrgIcon(role) {
  const normalizedRole = role.replace(/\s+/g, ' ').trim().toUpperCase();
  const match = orgIconMap.find((item) => item.match === normalizedRole);
  return match?.Icon || PackageCheck;
}

const tagIconMap = [
  { includes: 'HEAVY EQUIPMENT', Icon: Truck },
  { includes: 'WORKSHOP', Icon: HardHat },
  { includes: 'FUEL', Icon: Droplet },
  { includes: 'SPAREPARTS', Icon: PackageSearch },
  { includes: 'TRADING', Icon: BriefcaseBusiness },
  { includes: 'DIESEL', Icon: Droplet },
  { includes: 'RENTAL', Icon: Truck },
  { includes: 'PUMP', Icon: Wrench },
  { includes: 'SERVICING', Icon: Wrench },
  { includes: 'DIVISION', Icon: PackageCheck },
];

function getTagIcon(label) {
  const normalizedLabel = label.replace(/\s+/g, ' ').trim().toUpperCase();
  const match = tagIconMap.find((item) => normalizedLabel.includes(item.includes));
  return match?.Icon || PackageCheck;
}

function normalizeLines(block) {
  const rawLines = block.split('\n').map((l) => l.trimEnd());
  const lines = [];
  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i];
    if (line === '•' && i + 1 < rawLines.length) {
      lines.push('• ' + rawLines[i + 1].trim());
      i++;
    } else if (/^\d+\.$/.test(line) && i + 1 < rawLines.length) {
      lines.push(line + ' ' + rawLines[i + 1].trim());
      i++;
    } else {
      lines.push(line);
    }
  }
  return lines.filter((l) => l.trim() !== '');
}

function classifyBlock(block, pageNum) {
  const lines = normalizeLines(block);
  if (lines.length === 0) return { type: 'empty' };

  const allUpper = lines.every((l) => l === l.toUpperCase());
  const avgLen = lines.reduce((s, l) => s + l.length, 0) / lines.length;
  const hasPeriod = lines.some((l) => /\.[\s"]*$/.test(l));
  const isShort = avgLen < 30;

  // Bullet list
  const bulletLines = lines.filter((l) => l.startsWith('•'));
  if (bulletLines.length > 0) {
    return {
      type: 'bullets',
      items: bulletLines.map((l) => l.replace(/^•\s*/, '')),
    };
  }

  // Numbered list
  const numberedLines = lines.filter((l) => /^\d+\.\s+/.test(l));
  if (numberedLines.length > 1) {
    return {
      type: 'numbered',
      items: numberedLines.map((l) => l.replace(/^\d+\.\s*/, '')),
    };
  }

  // Org chart pages (14, 15) — detect before headings so roles become org cards
  if (
    (pageNum === 14 || pageNum === 15) &&
    allUpper &&
    isShort &&
    lines.length <= 2
  ) {
    return { type: 'orgchart', text: lines.join(' ') };
  }

  // Heading detection: all-caps short blocks, OR title-case short blocks without periods
  const isTitleCase = lines.every((l) =>
    l.split(/\s+/).every((w) => w.length === 0 || (w[0] === w[0].toUpperCase() && w.slice(1) === w.slice(1).toLowerCase()))
  );
  const looksLikeHeading =
    block.length < 80 &&
    !hasPeriod &&
    lines.length <= 2 &&
    (allUpper || isTitleCase);

  if (looksLikeHeading) {
    return { type: 'heading', text: lines.join(' ') };
  }

  // Quote / vision-mission (supports straight and smart quotes)
  const trimmed = block.trim();
  const startsQuote = trimmed.startsWith('"') || trimmed.startsWith('\u201C');
  const endsQuote =
    trimmed.endsWith('"') ||
    trimmed.endsWith('\u201D') ||
    trimmed.endsWith('".') ||
    trimmed.endsWith('\u201D.');
  if (startsQuote && endsQuote) {
    return { type: 'quote', text: lines.join(' ') };
  }

  // Short uppercase labels / tags (e.g. page 4 end)
  if (allUpper && isShort && lines.length <= 2) {
    return { type: 'tag', text: lines.join(' ') };
  }

  // Default paragraph
  return { type: 'paragraph', text: lines.join('\n') };
}

function getListType(block) {
  const t = block.trim();
  if (/^\d+\.\s+/.test(t)) return 'numbered';
  if (t.startsWith('•')) return 'bullet';
  // also detect when • is on its own line within the block
  if (/\n\s*•/.test(block)) return 'bullet';
  return null;
}

function parsePageText(text, pageNum) {
  if (!text) return [];

  if (pageNum === 14) {
    return [{ type: 'orgchart-group', items: parseOrgRoles(text) }];
  }

  const rawBlocks = text.split(/\n\s*\n/).filter((b) => b.trim() !== '');
  const blocks = [];

  for (let i = 0; i < rawBlocks.length; i++) {
    const block = rawBlocks[i].trim();
    if (pageNum === 5 && block === 'A') {
      continue;
    }
    if (/^\d+\.$/.test(block) && i + 1 < rawBlocks.length) {
      blocks.push(`${block} ${rawBlocks[i + 1].trim()}`);
      i++;
    } else {
      blocks.push(rawBlocks[i]);
    }
  }

  // Merge consecutive blocks of the same list type so lists render together
  const merged = [];
  let currentList = [];
  let currentListType = null;

  blocks.forEach((block) => {
    const type = getListType(block);
    if (type && type === currentListType) {
      currentList.push(block);
    } else {
      if (currentList.length > 0) {
        merged.push(currentList.join('\n'));
      }
      currentListType = type;
      currentList = type ? [block] : [];
      if (!type) merged.push(block);
    }
  });

  if (currentList.length > 0) {
    merged.push(currentList.join('\n'));
  }

  const result = merged.map((block) => classifyBlock(block, pageNum));

  // Convert runs of 3+ consecutive headings to tags (e.g. page 4 labels)
  for (let i = 0; i < result.length; i++) {
    if (result[i].type === 'heading') {
      let j = i;
      while (j < result.length && result[j].type === 'heading') j++;
      if (j - i >= 3) {
        for (let k = i; k < j; k++) {
          result[k] = { ...result[k], type: 'tag' };
        }
      }
      i = j - 1;
    }
  }

  return result;
}

function parseOrgRoles(text) {
  const rawRoles = text
    .split(/\n\s*\n/)
    .map((block) => block.replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  const roles = [];

  for (let i = 0; i < rawRoles.length; i++) {
    const role = rawRoles[i];

    if (role.endsWith('&') && i + 1 < rawRoles.length) {
      roles.push({ type: 'orgchart', text: `${role} ${rawRoles[i + 1]}` });
      i++;
      continue;
    }

    roles.push({ type: 'orgchart', text: role });
  }

  return roles;
}

function OrgChartBlock({ items }) {
  return (
    <div className="org-chart">
      {items.map((item, i) => {
        const Icon = getOrgIcon(item.text);

        return (
          <div
            className="org-card reveal card-reveal"
            style={{ '--reveal-index': i % 6 }}
            key={`${item.text}-${i}`}
          >
            <span className="org-icon" aria-hidden="true">
              <Icon size={24} strokeWidth={2.2} />
            </span>
            <span className="org-role">{item.text}</span>
          </div>
        );
      })}
    </div>
  );
}

function TagGrid({ items }) {
  return (
    <div className="tag-grid">
      {items.map((item, i) => {
        const Icon = getTagIcon(item.text);

        return (
          <span
            className="industrial-tag reveal card-reveal"
            style={{ '--reveal-index': i % 6 }}
            key={`${item.text}-${i}`}
          >
            <span className="tag-icon" aria-hidden="true">
              <Icon size={20} strokeWidth={2.2} />
            </span>
            <span>{item.text}</span>
          </span>
        );
      })}
    </div>
  );
}

export default function PageText({ text, pageNum }) {
  const blocks = parsePageText(text, pageNum);

  // Group consecutive orgchart items for hierarchy layout on pages 14/15
  const grouped = [];
  let currentGroup = [];

  blocks.forEach((block) => {
    if (block.type === 'orgchart') {
      currentGroup.push(block);
    } else {
      if (currentGroup.length > 0) {
        grouped.push({ type: 'orgchart-group', items: currentGroup });
        currentGroup = [];
      }
      grouped.push(block);
    }
  });
  if (currentGroup.length > 0) {
    grouped.push({ type: 'orgchart-group', items: currentGroup });
  }

  return (
    <div className="pdf-text-blocks">
      {grouped.map((block, idx) => {
        if (block.type === 'orgchart-group') {
          return <OrgChartBlock key={idx} items={block.items} />;
        }

        if (block.type === 'heading') {
          return (
            <h2 className="text-heading reveal" key={idx}>
              <span className="heading-line" />
              {block.text}
            </h2>
          );
        }

        if (block.type === 'quote') {
          return (
            <blockquote className="text-quote reveal" key={idx}>
              <span className="quote-mark">"</span>
              {block.text}
            </blockquote>
          );
        }

        if (block.type === 'bullets') {
          return (
            <ul className="text-list bullet-list reveal" key={idx}>
              {block.items.map((item, i) => (
                <li key={i}>
                  <span className="list-marker" />
                  {item}
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === 'numbered') {
          return (
            <ol className="text-list numbered-list reveal" key={idx}>
              {block.items.map((item, i) => (
                <li key={i}>
                  <span className="list-num">{String(i + 1).padStart(2, '0')}</span>
                  {item}
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === 'tag') {
          return <TagGrid key={idx} items={[block]} />;
        }

        if (block.type === 'paragraph') {
          return (
            <p className="text-paragraph reveal" key={idx}>
              {block.text.split('\n').map((line, i, arr) => (
                <span key={i}>
                  {line}
                  {i < arr.length - 1 && <br />}
                </span>
              ))}
            </p>
          );
        }

        return null;
      })}
    </div>
  );
}
