export interface IconMetadata {
    readonly name: string;
    readonly sourceName: string;
    readonly figmaNodeId: string | null;
    readonly category: string;
    readonly sourceHash: string;
    /** `"stratis"` for Stratis UI Icons, `"extra"` for icons drawn for sutlac (extra-icons/). */
    readonly origin: "stratis" | "extra";
}
export declare const iconNames: readonly ["Activity", "AddSquare01", "AddSquare02", "AddSquare03", "AddSquare04", "Alarm01", "Alarm02", "Alarm03", "Alarm04", "Alarm05", "Alarm06", "AlarmCheck", "AlarmMinus", "AlarmOff", "AlarmPlus", "AlertCircle", "AlertSquare", "AlertTriangle", "AlignCenter", "AlignDown01", "AlignDown02", "AlignHorizontalCenter01", "AlignHorizontalCenter02", "AlignHorizontalCenter03", "AlignJustify", "AlignLeft", "AlignLeft01", "AlignLeft02", "AlignRight", "AlignRight01", "AlignRight02", "AlignUp01", "AlignUp02", "AlignVerticalCenter01", "AlignVerticalCenter02", "AlignVerticalCenter03", "Annotation", "AnnotationAlert", "AnnotationCheck", "AnnotationInformation", "AnnotationPlus", "AnnotationTyping", "AnnotationX", "ArrowCurveLeftDown", "ArrowCurveLeftRight", "ArrowCurveLeftUp", "ArrowCurveRightUp", "ArrowCurveUpLeft", "ArrowCurveUpRight", "ArrowDown", "ArrowDownContained01", "ArrowDownContained02", "ArrowDownLeft", "ArrowDownLeftAlt2", "ArrowDownLeftContained", "ArrowDownLeftSm", "ArrowDownLeftSquareContained", "ArrowDownRight", "ArrowDownRightAlt2", "ArrowDownRightContained", "ArrowDownRightSm", "ArrowDownRightSquareContained", "ArrowDownSquareContained", "ArrowExpand01", "ArrowExpand02", "ArrowExpand03", "ArrowExpand04", "ArrowLeft", "ArrowLeftContained01", "ArrowLeftContained02", "ArrowLeftSm", "ArrowLeftSquareContained", "ArrowRefresh01", "ArrowRefresh02", "ArrowRefresh03", "ArrowRefresh04", "ArrowRefresh05", "ArrowRefresh06", "ArrowRight", "ArrowRightContained01", "ArrowRightContained02", "ArrowRightSm", "ArrowRightSquareContained", "ArrowRotateLeft01", "ArrowRotateLeft02", "ArrowRotateRight01", "ArrowRotateRight02", "ArrowSwitchHorizontal", "ArrowSwitchHorizontalAlt2", "ArrowUp", "ArrowUpContained01", "ArrowUpContained02", "ArrowUpLeft", "ArrowUpLeftContained", "ArrowUpLeftSm", "ArrowUpLeftSquareContained", "ArrowUpRight", "ArrowUpRightContained", "ArrowUpRightSm", "ArrowUpRightSquareContained", "ArrowUpSm", "ArrowUpSquareContained", "Atom", "Attatchment01", "Attatchment02", "AudioSettings01", "AudioSettings02", "Bag01", "Bag02", "Bag03", "Bag04", "Bag05", "Bank", "BankNote01", "BankNote02", "BankNote03", "BankNote04", "BankNote05", "BankNote06", "BarChart", "BarChart01", "BarChart02", "BarChart03", "BarChart04", "BarChart05", "BarChartSquare01", "BarChartSquare02", "BarChartSquare03", "BarChartSquareDown01", "BarChartSquareDown02", "BarChartSquareUp01", "BarChartSquareUp01Alt2", "BarGroup01", "BarGroup02", "BarGroup03", "Battery01", "Battery02", "Battery03", "Battery04", "BatteryEmpty", "BatteryFill01", "BatteryFill02", "BatteryFill04", "Bell01", "Bell02", "Bell03", "Bell04", "BellOff01", "BellOff02", "BellRinging01", "BellRinging02", "BellRinging03", "BellRinging04", "Bezier01", "Bezier02", "Bluetooth01", "Bluetooth02", "Bold01", "Bold02", "Book01", "Book02", "Book03", "Book04", "Book05", "Book06", "Box", "Brackets", "BracketsCheck", "BracketsMinus", "BracketsPlus", "BracketsSlash", "BracketsTyping", "BracketsX", "Browser", "BrowserCode", "Calculator01", "Calculator02", "Calculator02Alt2", "Calendar01", "Calendar02", "Calendar03", "Calendar04", "Calendar05", "Calendar06", "Calendar07", "CalendarCheck", "CalendarMinus", "CalendarNumber", "CalendarPlus", "Camera01", "Camera02", "CameraLens", "CameraOff", "CancelLeft", "CancelRight", "Car", "CarAlt2", "Card01", "Card02", "CardAdd", "CardCheck", "CardDown", "CardEdit", "CardLock", "CardMinus", "CardNumber", "CardShield", "CardUp", "CardX", "Cart", "Center", "ChartBreakoutCircle", "ChartBreakoutSquare", "Check01", "Check02", "CheckBroken", "CheckContained", "CheckSquareBroken", "CheckSquareContained", "ChevronDoubleDown", "ChevronDoubleLeft", "ChevronDoubleRight", "ChevronDoubleUp", "ChevronDown", "ChevronLeft", "ChevronRight", "ChevronUp", "Chromecast", "Circle", "Clock01", "ClockBackward", "ClockCheck", "ClockForward", "ClockPlus", "Close", "Cloud01", "Cloud02", "Cloud03", "Cloud04", "CloudLightning", "CloudRain", "CloudSnow", "CloudSun", "Code01", "Code02", "Code03", "Code04", "CoinBroken", "CoinHand", "CoinNumber", "Coins", "CoinsRotate", "CoinUnbroken", "ColorPicker", "Colors01", "Colors02", "ColorSwatch01", "ColorSwatch02", "ColumnHorizontal01", "ColumnHorizontal02", "ColumnHorizontal03", "ColumnVertical01", "ColumnVertical02", "ColumnVertical03", "Compare", "Compass", "CompassAlt2", "CompassAlt3", "Component", "Computer", "Contrast", "CopyLeft", "CopyRight", "Crop01", "Crop02", "CurrencyBath", "CurrencyBitcoin", "CurrencyCent", "CurrencyCoinBath", "CurrencyCoinBitcoin", "CurrencyCoinCent", "CurrencyCoinDollar", "CurrencyCoinEuro", "CurrencyCoinPound", "CurrencyCoinRubel", "CurrencyCoinRupee", "CurrencyCoinYen", "CurrencyDollar", "CurrencyEuro", "CurrencyPound", "CurrencyRubel", "CurrencyRupee", "CurrencyYen", "Cursor01", "Cursor02", "Cursor03", "Cursor04", "Cursor05", "Cursor06", "CursorArrow", "Dash", "Data01", "Data02", "Data03", "Data04", "Delete", "Delivery", "Diamond", "DiamondAlt2", "Disc", "DiscountCircle", "DiscountSquare", "DiscountStar01", "DiscountStar02", "DiscountStar03", "Divider", "DotHorizontal", "DotVertical", "DownArrow", "DownArrowSm", "Download", "Download01", "Download02", "Drop", "DropAlt2", "Edit01", "Edit02", "Edit03", "Edit04", "EditContained", "Email", "Embed", "Equals", "EqualsNot", "Eraser01", "Eraser02", "Expand", "Expand02", "Eye", "EyeClosed", "EyeOpen", "FaceId01", "FaceId02", "FastBackward", "FastForward", "Favourite", "Feather01", "Feather02", "File", "File01", "File02", "File03", "File04", "File05", "File06", "FileAttach01", "FileAttach02", "FileAttach03", "FileBranch", "FileCheck01", "FileCheck02", "FileCode", "FileDown01", "FileDown02", "FileEdit01", "FileEdit02", "FileEye01", "FileEye02", "FileLock01", "FileLock02", "FileLock03", "FileMinus01", "FileMinus02", "FileMultiple", "FileNone", "FilePlus01", "FilePlus02", "FileQuestion01", "FileQuestion02", "FileReturn01", "FileReturn02", "FileSearch01", "FileSearch02", "FileShield01", "FileShield02", "FileShield03", "FileShred", "FileUp01", "FileUp02", "FileX02", "Filter", "Fingerpint01", "Fingerpint02", "Flame01", "FlashOff", "FlashOn", "FlexAlignBottom01", "FlexAlignCenter01", "FlexAlignLeft01", "FlexAlignRight01", "FlexAlignSpaced01", "FlexAlignTop01", "FlexColumns", "FlexRows", "Flip01", "Flip02", "FlipLeft", "FlipRight", "Folder", "FolderCode", "FolderDown01", "FolderDown02", "FolderMinus01", "FolderMinus01Alt2", "FolderOpen01", "FolderOpen02", "FolderOpen03", "FolderPlus01", "FolderPlus02", "FolderSearch01", "FolderSearch02", "FolderShield", "FolderUp01", "FolderUp02", "FolderX01", "FolderX02", "Gear", "Gift01", "Gift02", "GitBranch01", "GitBranch02", "GitBranch03", "GitBranch04", "GitBranch05", "GitMerge", "GitPullRequest", "Glasses01", "Glasses01Alt2", "Glasses01Alt3", "Glasses02", "Globe", "Globe01", "Globe01Alt2", "Globe02", "Globe02Alt2", "Globe03", "Globe04", "Globe05", "GraduationCap01", "GraduationCap02", "Grid01", "Grid02", "Grid03", "Grid04Filled", "Hash01", "Hash02", "Header01", "Header02", "Headphones", "Heart", "Help", "HelpCircleContained", "HelpSquareContained", "Hexagon", "Home01", "Home02", "Home03", "Home04", "Home05", "HorizontalChart01", "HorizontalChart02", "HorizontalChart03", "Hourglass01", "Hourglass02", "Hourglass03", "IconGlyph", "Image", "Image01", "Image02", "Image03", "Image04", "ImageAdd", "ImageAvatar", "ImageCheck", "ImageDown", "ImageFocus", "ImageIndentLeft", "ImageIndentRight", "ImageMinus", "ImageNoBorders", "ImageQuestion", "ImageUp", "ImageX", "Inbox01", "Inbox02", "IndentDecrease", "IndentIncrease", "IndentLeft", "IndentRight", "InformationCircleContained", "InfoSquare01Contained", "InfoSquare02ContainedFilled", "Intersect", "Iphone02", "IssueOpen", "Italics01", "Italics02", "Key01", "Key02", "Keyboard", "Laptop01", "Laptop02", "Layers01", "Layers02", "Layers03", "Layers04", "Layers05", "Layout01", "Layout02", "Layout03", "Layout04", "LayoutBottom", "LayoutGrid01", "LayoutLeft", "LayoutRight", "LayoutScale", "LayoutTop", "LetterSpacing01", "LetterSpacing02", "LetterSpacing03", "Lightbulb01", "Lightbulb02", "Lightbulb03", "Lightning01", "Lightning02", "LightningCircleContained", "LightningFilled", "LightningSquareContained", "LineChartDown01", "LineChartDown02", "LineChartUp01", "LineChartUp02", "LineHeight", "Link", "LinkAngled", "LinkBroken", "LinkExternal", "List", "ListAlt2", "ListNumbers", "Loader01", "Loader02", "Lock01", "Lock02", "Lock03", "Lock04", "LockOpen01", "LockOpen02", "LockOpen03", "LockOpen04", "Logout01", "Logout02", "Logout03", "Logout04", "Luggage01", "Luggage02", "Luggage03", "Luggage04", "Mail01", "Mail02", "Mail03", "Mail04", "Mail05", "Map01", "Map01Alt2", "Map02", "Map03", "Map04", "Marker01", "Marker02", "Marker03", "Marker04", "Marker05", "Marker06", "Maximise01", "Maximise02", "MediaStrip01", "MediaStrip02", "Menu01", "Menu02", "Menu03", "Menu04", "Menu05", "MessageAlertCircle", "MessageAlertPlus", "MessageChat01", "MessageChat01Alt2", "MessageCircle", "MessageNotifyCircle", "MessageNotifySquare", "MessageSquare", "MessageSquareAlert", "MessageSquareInformation", "MessageSquarePlus", "MessageSquarePlusAlt2", "MessageSquareTyping", "MessageSquareX", "MessageText01", "MessageText02", "MessageTyping", "MessageX", "Microphone01", "Microphone02", "MicrophoneOff01", "MicrophoneOff02", "Minimise01", "Minimise02", "MinusCircleContained", "MinusSquareContained", "Moon01", "Moon02", "Mouse", "Move", "Note01", "Note02", "NotificationBox", "NotificationBubble", "NotificationSquare01", "NotificationSquare02", "Octagon", "Open", "Overlap", "Package01", "Package02", "PackageCheck", "PackageMinus", "PackagePlus", "PackageX", "PaintBucket01", "PaintBucket02", "Palette", "Paperclip", "Paperclip01", "Paperclip02", "Passport", "Password01", "Password02", "Pause01", "Pause02", "Pause03", "Pencil01", "Pencil02", "Pencil03", "Pentagon", "PenTool01", "PenTool02", "PenTool03", "PenTool04", "Percent01", "Percent02", "Percent03", "Perspective", "Phone", "PhoneCall01", "PhoneCall02", "PhoneDown", "PhoneIncoming01", "PhoneIncoming02", "PhoneOff", "PhoneOutgoing01", "PhoneOutgoing02", "PhoneUp", "PhoneX", "PieChart01", "PieChart02", "PieChart03", "Plane", "Play01", "Play02", "Play03", "Plug01", "Plus01", "Plus02", "Plus03", "Pointer01", "Pointer02", "Pointing", "Power", "Presentation01", "Presentation02", "Presentation03", "Progress", "Quote", "Receipt", "ReceiptLines", "Refresh01", "Refresh01Alt2", "Rss", "Ruler", "Save01", "Save02", "Scale01", "Scale02", "Scale03", "Scan", "ScanAlt2", "Scissors01", "Scissors02", "Scissors03", "Scissors04", "Search01", "Search02", "Send01", "Send02", "Send03", "Server01", "Server02", "Server03", "Server04", "Server05", "Server06", "ServerDown", "ServerUp", "Settings", "Share", "ShareAlt2", "Shield01", "Shield02", "ShieldCheck", "ShieldPlus", "Shuffle", "Signal", "Skew", "SkipBack", "SkipForward", "Slash01Backward", "Slash01Forward", "Slash02Forward", "Slash02ForwardAlt2", "SmileyHappy", "SmileyHappyPlus", "SmileyNeutral", "SmileySad", "SmileyWink", "Snowflake", "SortHorizontal", "SortVertical01", "SortVertical02", "SpaceHeight", "SpaceHorizontal", "SpaceVertical", "SpaceWidth", "Speaker", "Square", "Star01", "Star02", "Stars", "Stop01", "Stop02", "StopCircleContained", "Stopwatch01", "Stopwatch02", "Stopwatch03", "Stopwatch04", "Stopwatch05", "StopwatchOff", "StopwatchSnooze", "Sun01", "Sun02", "Sun03", "SunDown", "SunUp", "Superscript", "Table", "Tag", "Target01", "Target01Alt2", "Target02", "Target02Alt2", "Target03", "Target04", "Temperature01", "Temperature02", "Temperature03", "Temperature04", "Terminal", "TextInput01", "TextInput02", "ThumbDown", "ThumbUp", "Ticket01", "Ticket02", "ToggleRight", "ToogleLeft", "Train", "TrainAlt2", "Transform", "Trash01", "Trash02", "Trash03", "Trash04", "TrendDown01", "TrendDown02", "TrendUp01", "TrendUp02", "Triangle", "Truck", "Tv", "Type01", "Type02", "Type03", "TypeStrike01", "TypeStrike02", "Umbrella", "Umbrella01", "Umbrella02", "Underline01", "Underline02", "Union", "Upload01", "Upload02", "Upload03", "Upload04", "UserProfile01", "UserProfile02", "UserProfile03", "UserProfile03Alt2", "UserProfileAdd01", "UserProfileAdd02", "UserProfileCheck", "UserProfileCircle", "UserProfileDown", "UserProfileGroup", "UserProfileLeft", "UserProfileMinus", "UserProfileRight", "UserProfileSquare", "UserProfileStar", "UserProfileUp", "UserProfileX", "UsersProfiles01", "UsersProfiles02", "UsersProfiles03", "UsersProfilesCheck", "UsersProfilesDown", "UsersProfilesLeft", "UsersProfilesMinus", "UsersProfilesPlus", "UsersProfilesRight", "UsersProfilesUp", "UsersProfilesX", "Variant", "VideoOff", "VideoOn", "Volume01", "Volume02", "Volume03", "Volume04", "Volume05", "Volume06", "Volume07", "Wallert04", "Wallet01", "Wallet02", "Wallet03", "Watch01", "Watch02", "Waveform", "Webcam", "WifiOff", "WifiOn", "Wind01", "Wind02", "Wind03", "Wrench", "X01", "X02", "X03", "XCircleContained", "XSquareContained", "Youtube", "Zap", "ZoomIn", "ZoomOut"];
export declare const iconMetadata: readonly [{
    readonly name: "Activity";
    readonly sourceName: "activity";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "6a34cd8b02c1fa3c3707164b29544f8d0270fa87f9d3937c7256a5a0582165d0";
    readonly origin: "stratis";
}, {
    readonly name: "AddSquare01";
    readonly sourceName: "add-square01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "0ab9b59cc0035073ddb48b38f35829c9955724fc28c701e76146f3116f123aa9";
    readonly origin: "stratis";
}, {
    readonly name: "AddSquare02";
    readonly sourceName: "add-square02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d3483bc6165b0535b8b7c16c0c03b8d1f3dc2627857ccbb17030abe75e0ce8a7";
    readonly origin: "stratis";
}, {
    readonly name: "AddSquare03";
    readonly sourceName: "add-square03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "65ea7688f8511e08beb20833f743dff1dcc72606b6f712abbe93b42cf32e5554";
    readonly origin: "stratis";
}, {
    readonly name: "AddSquare04";
    readonly sourceName: "add-square04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "1367be2c5faff4348ea8e7b245dbab1c049edf25078f0f85a7cc4acc138907b3";
    readonly origin: "stratis";
}, {
    readonly name: "Alarm01";
    readonly sourceName: "alarm01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "a088e3bdb3826a2ea030b3f34108c88d4bda500c24088f796dd68b3c4efed792";
    readonly origin: "stratis";
}, {
    readonly name: "Alarm02";
    readonly sourceName: "alarm02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8efc30dbe8454e51a3937f00ed396132e9f47564009463a42ab5ec02f70b142e";
    readonly origin: "stratis";
}, {
    readonly name: "Alarm03";
    readonly sourceName: "alarm03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "fb6b616bfb8a59f8aeb6d72e010935294aa9ab112efc0f6ed2877bdd963259d6";
    readonly origin: "stratis";
}, {
    readonly name: "Alarm04";
    readonly sourceName: "alarm04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ab8c9f78cc09d83966a85c471d24ba04380bb551cf530c510aacf4ad6dff0dcb";
    readonly origin: "stratis";
}, {
    readonly name: "Alarm05";
    readonly sourceName: "alarm05";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "5fb40ba1e1ea89bb9b160ac6c157dbe33ee7d34b16cb63ae8661d6ab06f5ad93";
    readonly origin: "stratis";
}, {
    readonly name: "Alarm06";
    readonly sourceName: "alarm06";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "2a1f68584e25584dbe0687da52d5182b4b1541d975cf402fefcb4ef1ef5b33ea";
    readonly origin: "stratis";
}, {
    readonly name: "AlarmCheck";
    readonly sourceName: "alarm-check";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "27c038f8ed5c77669293e3d3e9ce265e0668ffbb72e100e9068631f23d88f7c9";
    readonly origin: "stratis";
}, {
    readonly name: "AlarmMinus";
    readonly sourceName: "alarm-minus";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ff4d7ec1f3d97d09ff3e9bf5e133ff5cd94417196726bda7c2b6ed772f0c8f4b";
    readonly origin: "stratis";
}, {
    readonly name: "AlarmOff";
    readonly sourceName: "alarm-off";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ca73f0528736a1e4f7338eb086a11ee2b99a7203bdd8e8bb98570cbb51e66ee0";
    readonly origin: "stratis";
}, {
    readonly name: "AlarmPlus";
    readonly sourceName: "alarm-plus";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d4c85a8767fb5411579204adaed9a05623c0c11aace32fb480127c46e214e401";
    readonly origin: "stratis";
}, {
    readonly name: "AlertCircle";
    readonly sourceName: "alert-circle";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "ff287284b09ad144ee50a370510d1a6be8de28f43ef404aa9a5e630cb786c20a";
    readonly origin: "stratis";
}, {
    readonly name: "AlertSquare";
    readonly sourceName: "alert-square";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "a790330a2ca425dd6db063ac80429996d827ae36caad01cb79916448f3f79ff7";
    readonly origin: "stratis";
}, {
    readonly name: "AlertTriangle";
    readonly sourceName: "alert-triangle";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "88841dfadeade43e35f51fbf66ee2c2382f9ea484c2d8679ffb18e5c22427923";
    readonly origin: "stratis";
}, {
    readonly name: "AlignCenter";
    readonly sourceName: "align-center";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "f4de84247e93bfa92b217d6441e02d73261bbbd4c287e983ca0a0d8a487857e6";
    readonly origin: "stratis";
}, {
    readonly name: "AlignDown01";
    readonly sourceName: "align-down01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "199ae46434c79d58baf0aa7fe44f3711539b133cf7db2c9aebbc013306d956c6";
    readonly origin: "stratis";
}, {
    readonly name: "AlignDown02";
    readonly sourceName: "align-down02";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "a39baa7c0e15de39cb5d610957c2faf4243fefb75925c5645b763e3b4956eac2";
    readonly origin: "stratis";
}, {
    readonly name: "AlignHorizontalCenter01";
    readonly sourceName: "align-horizontal-center01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "9573e74b4f704c85206d19f2b0ebc34724d686ed726fd7b4f63c406e32df0fec";
    readonly origin: "stratis";
}, {
    readonly name: "AlignHorizontalCenter02";
    readonly sourceName: "align-horizontal-center02";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "e8590f19d510e6dc6d970f80b6f4ca52fd5851f34c4fd7d2ad0152f96cf0ac31";
    readonly origin: "stratis";
}, {
    readonly name: "AlignHorizontalCenter03";
    readonly sourceName: "align-horizontal-center03";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "8fcbc5f3f549daa7abc343e504fd2bd8353d1e2052da855043b01c1d0f156f85";
    readonly origin: "stratis";
}, {
    readonly name: "AlignJustify";
    readonly sourceName: "align-justify";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "d5ba60c5752ea05c6d148ae85ae6b3864869431426dc1e5aa34d053d1a64bd08";
    readonly origin: "stratis";
}, {
    readonly name: "AlignLeft";
    readonly sourceName: "align-left";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "5fcaeb3da85369f1ae05eb3fc293dc12a8bf3d06566569048b5a7c8762ef6d55";
    readonly origin: "stratis";
}, {
    readonly name: "AlignLeft01";
    readonly sourceName: "align-left01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "88a7b9731f757cff0771bc5538001b252aab98155268eb45bf6b1c2f1bcb2aec";
    readonly origin: "stratis";
}, {
    readonly name: "AlignLeft02";
    readonly sourceName: "align-left02";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "3a02fe7d84b4970cd6b3c99020d2dd1fa0af7d5e713f40b048f3b66bb8a777ad";
    readonly origin: "stratis";
}, {
    readonly name: "AlignRight";
    readonly sourceName: "align-right";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "84d4d83906526781b9275cf99c36695d350fa6512b1f45c5299c67cbc606e1cf";
    readonly origin: "stratis";
}, {
    readonly name: "AlignRight01";
    readonly sourceName: "align-right01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "0d567118d55fda9120a3d4d66ddba4a6e60f73711394b3f1994b91f52e389deb";
    readonly origin: "stratis";
}, {
    readonly name: "AlignRight02";
    readonly sourceName: "align-right02";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "3549268a4d269e9e57bf4da01210b89272bbdec1a267a07c120e736c283a6a7f";
    readonly origin: "stratis";
}, {
    readonly name: "AlignUp01";
    readonly sourceName: "align-up01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "a93cb14462abd2cb7b8638599c192c454b7bd9b2d0d956ef6fdcd7cc36a63fa2";
    readonly origin: "stratis";
}, {
    readonly name: "AlignUp02";
    readonly sourceName: "align-up02";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "2e9f98d55f82c8a47bbc62bddcfdbaf7fa0343c9488f472777696f0e780a51e4";
    readonly origin: "stratis";
}, {
    readonly name: "AlignVerticalCenter01";
    readonly sourceName: "align-vertical-center01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "b229395a0e81499433425fb0f6a127fe7b4ed96aac06c9842ff64f0777bf7841";
    readonly origin: "stratis";
}, {
    readonly name: "AlignVerticalCenter02";
    readonly sourceName: "align-vertical-center02";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "dbb06043886f80bcd0949fec1ac456415f48dae979d957706959bbd9e5b71be0";
    readonly origin: "stratis";
}, {
    readonly name: "AlignVerticalCenter03";
    readonly sourceName: "align-vertical-center03";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "234796053337cb1411cd2922d2cb26be91a7ff0831f28ef4302a0f2fcf46de6f";
    readonly origin: "stratis";
}, {
    readonly name: "Annotation";
    readonly sourceName: "annotation";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "79f37e12cd816dbe65ad39d78f57286555636bc6cfe808e67ff1adf9dd0c4f1f";
    readonly origin: "stratis";
}, {
    readonly name: "AnnotationAlert";
    readonly sourceName: "annotation-alert";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "5115c5e431d310432cbb5c235845bf967d6f4cf644526104eac62e6926634f39";
    readonly origin: "stratis";
}, {
    readonly name: "AnnotationCheck";
    readonly sourceName: "annotation-check";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "0191fe5fe7c16bbc79090577053f6b97e00f6d9c0a043d1b3d8f5135a0066d38";
    readonly origin: "stratis";
}, {
    readonly name: "AnnotationInformation";
    readonly sourceName: "annotation-information";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "b26803e891dfb88298a82caeb71d95aef5d0b4391127baedbec8d6778a7541e8";
    readonly origin: "stratis";
}, {
    readonly name: "AnnotationPlus";
    readonly sourceName: "annotation-plus";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "20b509cf9b3a77466146205fbd43d6f1fdf4661f72f6685264ac735384158e30";
    readonly origin: "stratis";
}, {
    readonly name: "AnnotationTyping";
    readonly sourceName: "annotation-typing";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "ee3ee85a8662de3696d9e5b1d1e74c21b26a403da4aaaa2fe9078c6bb5c7b35b";
    readonly origin: "stratis";
}, {
    readonly name: "AnnotationX";
    readonly sourceName: "annotation-x";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "50513b3d8df86eef711b9761b550f4635807a07113de6ccfb92e3738fcc21edd";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowCurveLeftDown";
    readonly sourceName: "arrow-curve-left-down";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "968b9d74a54efe241c8e7a2f9bebc02e2f92b11cb426d7d1e477e86b2dd7fcdb";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowCurveLeftRight";
    readonly sourceName: "arrow-curve-left-right";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "df8d337ef0f334e474b5f1db8c09edf9ef09f708f6772faee75231a96777f677";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowCurveLeftUp";
    readonly sourceName: "arrow-curve-left-up";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "60ae8687bb3a5c27f11c5570a0ca8be19f825bd4fdafb1ccf620991a0fb89141";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowCurveRightUp";
    readonly sourceName: "arrow-curve-right-up";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "17ea6f5f31f5240e956572cec0ae32b395061df0b51d958c995b8d8d77117d7d";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowCurveUpLeft";
    readonly sourceName: "arrow-curve-up-left";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "3a6e04026e293d7f5d5728d4a48972bf581d34f5ae477873d4f8f4ac7591acf9";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowCurveUpRight";
    readonly sourceName: "arrow-curve-up-right";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "aaf4e7b990ec15a6325753daa37f1332bc9c60ee9e17d8c3a70c737bfab15b68";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowDown";
    readonly sourceName: "arrow-down";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "072354004c0d5f0f80faa950286d7daaf7ebfa985c384a0982edb8a58915c358";
    readonly origin: "extra";
}, {
    readonly name: "ArrowDownContained01";
    readonly sourceName: "arrow-down-contained01";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "ce3b64bbe7f36d24338fc59f7631837b46736842dbda938c7a578fdb6d6e86e2";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowDownContained02";
    readonly sourceName: "arrow-down-contained02";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "7da96711b49ca0b06c3e18a7c30d06cd20acd64f2c46f58da9b6091407a52f74";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowDownLeft";
    readonly sourceName: "arrow-down-left";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "84e961890139bc7fee6485672446d557b89bbc43bbfce63d6c53758d59345e40";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowDownLeftAlt2";
    readonly sourceName: "arrow-down-left1";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "6b42655a9921cec7d7af44d58d9f87f1abe78e594e0e5838ada098ab8feae5b7";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowDownLeftContained";
    readonly sourceName: "arrow-down-left-contained";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "c7959a5698d42a15c2311a0e6e74f7af5b94d46783e38fca0e7fa6c4950da3da";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowDownLeftSm";
    readonly sourceName: "arrow-down-left-sm";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "fd844b5aae67e8a654b902b6b9d87b0307aeecd445488649cb66362b33c86a7f";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowDownLeftSquareContained";
    readonly sourceName: "arrow-down-left-square-contained";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "e335f0ca39dffd89883ca290d46645e2900d98755016f06b06131f48f0167d59";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowDownRight";
    readonly sourceName: "arrow-down-right";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "29a4d3dbd319ec9315e7af1f81f7dec9c63ad5fc639f1984ab620b56bec2ab78";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowDownRightAlt2";
    readonly sourceName: "arrow-down-right1";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "2f56664db6fac2298a581fdb4537f04b2ad29e02ffe196b208055f557d3198cd";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowDownRightContained";
    readonly sourceName: "arrow-down-right-contained";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "26d768fb5a805a98a6da11b7dc083153dcd9da94e9ba0c56903cf0651962d781";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowDownRightSm";
    readonly sourceName: "arrow-down-right-sm";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "d4cc4979410f74ce0a141bccf2b38a3cbab7ae842ed2e3ceea81980a668c25aa";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowDownRightSquareContained";
    readonly sourceName: "arrow-down-right-square-contained";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "0746d69ade2d324d9a45ad9683e0fd167209937cbf002f5e66fb072941b5891a";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowDownSquareContained";
    readonly sourceName: "arrow-down-square-contained";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "d289270cd4ff623ccbaffa4f13e3d196db198b966626a5b869eb7a5302e8d5f7";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowExpand01";
    readonly sourceName: "arrow-expand01";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "7ec3bf8b1133fdb0cdbd50f5decca1199649d889b68ae7479b41ae206851426b";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowExpand02";
    readonly sourceName: "arrow-expand02";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "0e38e9fef05b463988d35b47010cb51ef915ce4cea36bf9a6186848a8d19acae";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowExpand03";
    readonly sourceName: "arrow-expand03";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "5ff2c036a0b35d4f7dd137ec12ba49ae7cca9567b87fe702f5318e1138c36c3e";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowExpand04";
    readonly sourceName: "arrow-expand04";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "64c0a8ea6a7d96babfd9f22ba3c31c49b46b346e3083af20e645dc580987d3a6";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowLeft";
    readonly sourceName: "arrow-left";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "9a4b7ffb345a4498e53b17ac660c89ae054fbc0b4e2cbaf9fb98952bf450e343";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowLeftContained01";
    readonly sourceName: "arrow-left-contained01";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "0dc366f23fef29e1a4fe2b64cdaf7d0580283934709f5f3f5450c3d1c552771a";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowLeftContained02";
    readonly sourceName: "arrow-left-contained02";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "5c27f9d77b81829593c3b6f3b51784cc2c511ac9440e70f93e812934c0743901";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowLeftSm";
    readonly sourceName: "arrow-left-sm";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "6be4ea5c7b46b54f56f280748d4855bf08c56f1a4aa0f21abe81ed35937f21e0";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowLeftSquareContained";
    readonly sourceName: "arrow-left-square-contained";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "6b86312075ef8004da41a3e45d15c49ac02eda955f46c07609ba3ef31d74ec96";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowRefresh01";
    readonly sourceName: "arrow-refresh01";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "ee8b2067eb73344cb259d4726c53e5ae44720d5afd70dda7d93fabd973240d19";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowRefresh02";
    readonly sourceName: "arrow-refresh02";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "9dadd9e0948446ade66134835528bb526b0f03bb58c2e72d7caa31ca87ca1d68";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowRefresh03";
    readonly sourceName: "arrow-refresh03";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "de88548016f03e90e4ab98ca3e9d797be3d8ea809243167038d9881401677134";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowRefresh04";
    readonly sourceName: "arrow-refresh04";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "7bf92a012f5e20869143dc41884b3208add71ba9083203bfda0794e7ec236400";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowRefresh05";
    readonly sourceName: "arrow-refresh05";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "2966622e9b23379c656f2920aa9517cf7c662e3e11fd3b7e602db781a965e0f2";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowRefresh06";
    readonly sourceName: "arrow-refresh06";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "5860c184eddf2bada21f3d3b280b1882bc75de8faf1ce58908210a8a912d5042";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowRight";
    readonly sourceName: "arrow-right";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "e6a0e2722095235b38a73506a298d2bc3571d42c821532321b5cb85b9eba7fbc";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowRightContained01";
    readonly sourceName: "arrow-right-contained01";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "95827f9c8e807985ea08ef897817bbe7a169c10e0e80a62cf6228d928e5086af";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowRightContained02";
    readonly sourceName: "arrow-right-contained02";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "59944d73143269f49350ead635b8d0afe68e7e6bde2c96e484b2e22221f800e2";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowRightSm";
    readonly sourceName: "arrow-right-sm";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "804c46427527f428716f5b4e5b727f2080c6d7d59a18243e5856c86c80a9edd5";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowRightSquareContained";
    readonly sourceName: "arrow-right-square-contained";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "e936cab7237dbdc62c7962c83f1a02d0dedbd840caaf7cea19967b452d472341";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowRotateLeft01";
    readonly sourceName: "arrow-rotate-left01";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "78b2f9882d7e4ecd8afb0f51ea62702c482fa915f51be0091ae1a1c06a32ced5";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowRotateLeft02";
    readonly sourceName: "arrow-rotate-left02";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "18b03a012869fe0b8e3fc966b5e5ef99c9130b2448eb9e147e9449a6d376298a";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowRotateRight01";
    readonly sourceName: "arrow-rotate-right01";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "3ff0a6671cfcef4fdae7d4a1b302da475f0cb6b3e1b849a8b65504a3aa19d7ef";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowRotateRight02";
    readonly sourceName: "arrow-rotate-right02";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "0882b3e0909b6efa3ba4f1440bb054703c38409ec9b6214405966350e75224ed";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowSwitchHorizontal";
    readonly sourceName: "arrow-switch-horizontal";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "d39167b0ad4c8684cfec68aec48eb24b1d86b8c2641fcedc05645c1b7a7171c7";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowSwitchHorizontalAlt2";
    readonly sourceName: "arrow-switch-horizontal1";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "628777b7b8083e625f3ab919fb2ae02c71704fe165aad6f8dfd68e4b42600d2c";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowUp";
    readonly sourceName: "arrow-up";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "3794eb0a83d9b681136b8bb06443371919093b8b648f6513aa592ff97814c304";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowUpContained01";
    readonly sourceName: "arrow-up-contained01";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "4e6fb8bcd417701a581ae31e70b109ca59a0479ada5b49066bb3addcb61e7080";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowUpContained02";
    readonly sourceName: "arrow-up-contained02";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "eb76b6bd03927b40d0d270ffde4a33f134ae2d84b50059d7040d733334b37910";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowUpLeft";
    readonly sourceName: "arrow-up-left";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "4a8965a11c849937ebc10036bfaa52a5c6ee5e05983ac7247707111de34a62be";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowUpLeftContained";
    readonly sourceName: "arrow-up-left-contained";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "a9a3395e767a11e16756a45f413367a26842080402abe68ddd7f92d09f67a996";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowUpLeftSm";
    readonly sourceName: "arrow-up-left-sm";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "07c1afc8b2cb62660401835ec7fe62f17b5284c87e63de130e670e03b94bc257";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowUpLeftSquareContained";
    readonly sourceName: "arrow-up-left-square-contained";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "6a7fcdda0b0a4bef57cb1ceeb19faae919252082a92a310ed2c3b0d0a9ad6e9d";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowUpRight";
    readonly sourceName: "arrow-up-right";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "e9a71ffff79662f5d275f9a00bd572140e30fa4901af2c5b412561690d40b30d";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowUpRightContained";
    readonly sourceName: "arrow-up-right-contained";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "6c2ded23c7e58acf8422569123461294b4180881d6caaa7c45e030a57e2a743f";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowUpRightSm";
    readonly sourceName: "arrow-up-right-sm";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "deb26d9b8fe8e82dac023df647183349030c744920af233c9664adf9e6f097df";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowUpRightSquareContained";
    readonly sourceName: "arrow-up-right-square-contained";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "524ee7e7b05b6f4c35898d142a8378df8b9babc9bfacbfd1e0beca141e4accbe";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowUpSm";
    readonly sourceName: "arrow-up-sm";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "22b9ae0356f49e2d83f191fe83626958e35f87e8e0167383a629af6645c9d505";
    readonly origin: "stratis";
}, {
    readonly name: "ArrowUpSquareContained";
    readonly sourceName: "arrow-up-square-contained";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "5ece983ffc4011a4b9489e89248020da581f70e6dd174b9f8067496c381a72b9";
    readonly origin: "stratis";
}, {
    readonly name: "Atom";
    readonly sourceName: "atom";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e4b6a1620f218070523178585a20d5c5008a857c5531ac572fbe1d3f66577fdd";
    readonly origin: "stratis";
}, {
    readonly name: "Attatchment01";
    readonly sourceName: "attatchment01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "e6c36efbd1f5d688b83179b25e7dc6086762523363f9f5c3448d69c073ff5117";
    readonly origin: "stratis";
}, {
    readonly name: "Attatchment02";
    readonly sourceName: "attatchment02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "7694980f5b8fe34c4dd4a3b99b27dc007069191b97ba5dcae7593080662d5e0f";
    readonly origin: "stratis";
}, {
    readonly name: "AudioSettings01";
    readonly sourceName: "audio-settings01";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "bd04f9abd5965e039399c560acf6728ca32c14f2c8aec55ce9e3b2ddbd16e454";
    readonly origin: "stratis";
}, {
    readonly name: "AudioSettings02";
    readonly sourceName: "audio-settings02";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "fa9a7c376eccc6efad7ed28893dc7a1785fce1b31261877cf7fc0727aa96af28";
    readonly origin: "stratis";
}, {
    readonly name: "Bag01";
    readonly sourceName: "bag01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "cdd71c38a7095f96267a0f76c45ce614a3194e7f560de5df6cee94d5d2a2e32f";
    readonly origin: "stratis";
}, {
    readonly name: "Bag02";
    readonly sourceName: "bag02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "59168428d312af821bd2d8dc975540caafed83a40220d8a3a43a364fa0159a92";
    readonly origin: "stratis";
}, {
    readonly name: "Bag03";
    readonly sourceName: "bag03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "1c72e432d830bc435cc0521000c66f1b875d3f537ca1a8427385425cd89ba23c";
    readonly origin: "stratis";
}, {
    readonly name: "Bag04";
    readonly sourceName: "bag04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "52aa8ce30d0fce913fd99070ec82fc4c8c25369d15dbeae725fcd076c74ea154";
    readonly origin: "stratis";
}, {
    readonly name: "Bag05";
    readonly sourceName: "bag05";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "56ac4e20bd0414386c1625d7352ea83efd6de0df31b8f13ae8a80d2c2f5a5e14";
    readonly origin: "stratis";
}, {
    readonly name: "Bank";
    readonly sourceName: "bank";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "c0b5dbbb33902d73326805240d08b2e56fa1c6e23453910837ff8ddd105f3238";
    readonly origin: "stratis";
}, {
    readonly name: "BankNote01";
    readonly sourceName: "bank-note01";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "fef51e2b3373def0892125a6513e7100773dfc2489efc316a45528fe87a4ac7c";
    readonly origin: "stratis";
}, {
    readonly name: "BankNote02";
    readonly sourceName: "bank-note02";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "c0a3979109e60beb2bceb973966790986ab738cb8938075e12ee9c5f05b08ef6";
    readonly origin: "stratis";
}, {
    readonly name: "BankNote03";
    readonly sourceName: "bank-note03";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "14f4f5d6e42c3a897515adb86d1d99c54938a6eed341a9b7ccbd64b91d0395e3";
    readonly origin: "stratis";
}, {
    readonly name: "BankNote04";
    readonly sourceName: "bank-note04";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "c9ee79b726f6b4e1ef4e93cc114630a6907e3f34c9d3290bd004b360d25a8520";
    readonly origin: "stratis";
}, {
    readonly name: "BankNote05";
    readonly sourceName: "bank-note05";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "e004db7e81d46c7b823fb04ecbe80c118107259567e22979788efe9898910c31";
    readonly origin: "stratis";
}, {
    readonly name: "BankNote06";
    readonly sourceName: "bank-note06";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "32c7c4537dec86e3078551f5111128b24187e05570f8f0af7349f63e754da0e6";
    readonly origin: "stratis";
}, {
    readonly name: "BarChart";
    readonly sourceName: "bar-chart";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "85d50559909e5814dd5f8bff9cc343873d60da694f46a971d49bf84eb256e6da";
    readonly origin: "extra";
}, {
    readonly name: "BarChart01";
    readonly sourceName: "bar-chart01";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "7303daec9e19a593ed2cf11387aa70fa968f333a2ab1b6ff40b824c6aebf8920";
    readonly origin: "stratis";
}, {
    readonly name: "BarChart02";
    readonly sourceName: "bar-chart02";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "9fea56d2fbb022280a9b919116e034addf2933c72c49791f4503ab8460a4291e";
    readonly origin: "stratis";
}, {
    readonly name: "BarChart03";
    readonly sourceName: "bar-chart03";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "a282d5bb6179f9bf16a27d7eb699c020d269e9f767b37011a8413522aada0c82";
    readonly origin: "stratis";
}, {
    readonly name: "BarChart04";
    readonly sourceName: "bar-chart04";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "b15282f18caa72b0da64285d7af7c1c01d3ff35f92822afa2ab954b22b3062b8";
    readonly origin: "stratis";
}, {
    readonly name: "BarChart05";
    readonly sourceName: "bar-chart05";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "a5bf2af0c5d4cd3571b7cce52bac78e05a76f1877e26a0486a9ec7598b50b955";
    readonly origin: "stratis";
}, {
    readonly name: "BarChartSquare01";
    readonly sourceName: "bar-chart-square01";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "3a53ee2b9022d93ca3e98158354b8222ecf82e6d88979f9f9d294e66d5c8239a";
    readonly origin: "stratis";
}, {
    readonly name: "BarChartSquare02";
    readonly sourceName: "bar-chart-square02";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "1fdda2443d55359822c708dfd6ef8985ba99461d93e90210c994fd50dc364672";
    readonly origin: "stratis";
}, {
    readonly name: "BarChartSquare03";
    readonly sourceName: "bar-chart-square03";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "b69d8adc65733c9ccade78d37c6992ef112f890d494956d5ec091f0936e4fdc8";
    readonly origin: "stratis";
}, {
    readonly name: "BarChartSquareDown01";
    readonly sourceName: "bar-chart-square-down01";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "16ab36937dfbc2230fa059b5c2f94041dba920af7febed46fc4c75c9d0097713";
    readonly origin: "stratis";
}, {
    readonly name: "BarChartSquareDown02";
    readonly sourceName: "bar-chart-square-down02";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "3d999a9cff771654811846de277c8a2991da17dd7eef2ac8a374b552c9bd6446";
    readonly origin: "stratis";
}, {
    readonly name: "BarChartSquareUp01";
    readonly sourceName: "bar-chart-square-up01";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "43c22134df21943fdc6bceffec9eb9c96d28f8ebe6f9f8c111f18f196a46a74c";
    readonly origin: "stratis";
}, {
    readonly name: "BarChartSquareUp01Alt2";
    readonly sourceName: "bar-chart-square-up011";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "8fd164438e109fc3044c2d259e70455dc16b982c5fc298304de96b0a1b8ec7ff";
    readonly origin: "stratis";
}, {
    readonly name: "BarGroup01";
    readonly sourceName: "bar-group01";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "0e81739d25a30b57bd9d65824e324ea57f85c2282f6bcaabd8b858e965d85c8f";
    readonly origin: "stratis";
}, {
    readonly name: "BarGroup02";
    readonly sourceName: "bar-group02";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "0db5f5bfda0ff0ebaff7609bbb14f4ca19a5b19b0f4612197cec08aaaf6c3f56";
    readonly origin: "stratis";
}, {
    readonly name: "BarGroup03";
    readonly sourceName: "bar-group03";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "101a94de748f1fa7bf087c6e037c424551a8249e486f513af1717710aa343839";
    readonly origin: "stratis";
}, {
    readonly name: "Battery01";
    readonly sourceName: "battery01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "15b27d96a65287220d98bec18f24837200a44b9f9c85ad91f6157990741012ee";
    readonly origin: "stratis";
}, {
    readonly name: "Battery02";
    readonly sourceName: "battery02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "cf035a21bf0c11bb189f4c89dd3deeb741e3f580cf692d405ef9818069720e74";
    readonly origin: "stratis";
}, {
    readonly name: "Battery03";
    readonly sourceName: "battery03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "a5e186a11a26f96cad35e1c873ce010c1524cc02f1acae5710974dd4fb9d2c1a";
    readonly origin: "stratis";
}, {
    readonly name: "Battery04";
    readonly sourceName: "battery04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "5992a98438c06ca2c5aeaaf5e897fd0165daf29c5a47e571ff780ad21d58dbc1";
    readonly origin: "stratis";
}, {
    readonly name: "BatteryEmpty";
    readonly sourceName: "battery-empty";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8250764cbc2f9dab3bb7a9e872052cd38413660bc3a15f86ca16392d7c053966";
    readonly origin: "stratis";
}, {
    readonly name: "BatteryFill01";
    readonly sourceName: "battery-fill01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "4c0059edd8bec24269cc041ed806b2615109e438df88a93464434df519c8c448";
    readonly origin: "stratis";
}, {
    readonly name: "BatteryFill02";
    readonly sourceName: "battery-fill02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "7a6ddc306b4d96f1274c54e4de6ec202eff2440ebf0aa30ffff9f16e668ef90b";
    readonly origin: "stratis";
}, {
    readonly name: "BatteryFill04";
    readonly sourceName: "battery-fill04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "2943792d3438f5d8ef072706f41c5adeaf61acd6eb56b664c8f4d685bf063cfc";
    readonly origin: "stratis";
}, {
    readonly name: "Bell01";
    readonly sourceName: "bell01";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "914bc83df88bc7200fb0460e55d58ad61b22551effd99377e45b72d6905ea638";
    readonly origin: "stratis";
}, {
    readonly name: "Bell02";
    readonly sourceName: "bell02";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "f0a3e2c39f77173001c3f2400702710096c34aae0fa519f77f0f38f1bf081005";
    readonly origin: "stratis";
}, {
    readonly name: "Bell03";
    readonly sourceName: "bell03";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "514e136b697e4037ebae856b7b0b14c6ba22028b8dfb71c07bdd8575ef0f6771";
    readonly origin: "stratis";
}, {
    readonly name: "Bell04";
    readonly sourceName: "bell04";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "8ac443d473bdef1634dc408cc8f48389d26d69b2085cf8566c299f55281ce847";
    readonly origin: "stratis";
}, {
    readonly name: "BellOff01";
    readonly sourceName: "bell-off01";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "dd2698f9c8c9cb0c8ff903a83b737f454ead131ea2662ff85c5784d17136d78f";
    readonly origin: "stratis";
}, {
    readonly name: "BellOff02";
    readonly sourceName: "bell-off02";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "00c1c261c6a9afe108165ec97227a3c930b071a1ba42ccfc67b4fa3ca96575c3";
    readonly origin: "stratis";
}, {
    readonly name: "BellRinging01";
    readonly sourceName: "bell-ringing01";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "7e5fe79be414a115a470c604e08f0e5a2faf8055134293178c869f6f70906b7a";
    readonly origin: "stratis";
}, {
    readonly name: "BellRinging02";
    readonly sourceName: "bell-ringing02";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "7a86a691679f145a722effa1b8c4cfc1ae3b9ef7b3c654e159b2823255b6948e";
    readonly origin: "stratis";
}, {
    readonly name: "BellRinging03";
    readonly sourceName: "bell-ringing03";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "af00d03400a8e9c8df157f57762516c6c87389ad8d7ecf71c7a3c65c2cde38a2";
    readonly origin: "stratis";
}, {
    readonly name: "BellRinging04";
    readonly sourceName: "bell-ringing04";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "863cf8651614f7e24f3db6d49e536ddfef960410b39b8341b668ddbdf15f2b1c";
    readonly origin: "stratis";
}, {
    readonly name: "Bezier01";
    readonly sourceName: "bezier01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "be9ee62fe01a46c04a39e2a04fa69ccdd3a8ebbc04504834cbfa87eadda2a008";
    readonly origin: "stratis";
}, {
    readonly name: "Bezier02";
    readonly sourceName: "bezier02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "19c17f42e6be1cb65bece18bd79b2ab9963eb4acc7da0e1a4cf8038719f9c86b";
    readonly origin: "stratis";
}, {
    readonly name: "Bluetooth01";
    readonly sourceName: "bluetooth01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "de01b4dab74cb33cd9dc691366db664598e56332892e489df47b79ed09141348";
    readonly origin: "stratis";
}, {
    readonly name: "Bluetooth02";
    readonly sourceName: "bluetooth02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9651c22a149e966cba30c68e3a7484be6d2ca7e6acb01600a207d9ba728b2abb";
    readonly origin: "stratis";
}, {
    readonly name: "Bold01";
    readonly sourceName: "bold01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ff843a5a92ab83eb3c5ec6cb7fa7ada5e5842ed749736dd6474ce29618d4460e";
    readonly origin: "stratis";
}, {
    readonly name: "Bold02";
    readonly sourceName: "bold02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "98e21f217d5b43c4a7dbd09be0a67d6214b96cb710e8ade88979139ddd48d434";
    readonly origin: "stratis";
}, {
    readonly name: "Book01";
    readonly sourceName: "book01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "085ca39bcc349f8801204a9387ac49399a35fc714a28cf59221ffbdf6eabe5d2";
    readonly origin: "stratis";
}, {
    readonly name: "Book02";
    readonly sourceName: "book02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "7f375df22264418284390eb5e26b8e4eac739206984fbc699be7c2ef61fd95fb";
    readonly origin: "stratis";
}, {
    readonly name: "Book03";
    readonly sourceName: "book03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "dcfebfdfc38f614ce0b981b80e03dcc7c1a448856125b1aa4505c47b110716b7";
    readonly origin: "stratis";
}, {
    readonly name: "Book04";
    readonly sourceName: "book04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f1af46517611fd89a4c6f9623466e2184e7e529df1360a2d23b931aefe63a6b9";
    readonly origin: "stratis";
}, {
    readonly name: "Book05";
    readonly sourceName: "book05";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "35fbea8cb0a99228627f20330583060a6224bb8d07089b0dc3232e7dea5a4e08";
    readonly origin: "stratis";
}, {
    readonly name: "Book06";
    readonly sourceName: "book06";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "b36aeb158413a31df751ff8b6b399c096d2688f3b8359d8cdba85566f59ec612";
    readonly origin: "stratis";
}, {
    readonly name: "Box";
    readonly sourceName: "box";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "4396abe93bb0dac68d689045b3fa303a07da06605c1a60cc68d86ee940905e97";
    readonly origin: "stratis";
}, {
    readonly name: "Brackets";
    readonly sourceName: "brackets";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "4afb1d84fb3ddb62dabd9e1b576247ace6762bd303b74a222de19d25535b6c5d";
    readonly origin: "stratis";
}, {
    readonly name: "BracketsCheck";
    readonly sourceName: "brackets-check";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "5470bbf3233b25c9c457e734c8ae15889a72c95789481faa06cea4fea1bf9e8b";
    readonly origin: "stratis";
}, {
    readonly name: "BracketsMinus";
    readonly sourceName: "brackets-minus";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f26e154bd6e910ffdfb666cd72756c828eeebd62aefd0c4c087e2b606d9d0b34";
    readonly origin: "stratis";
}, {
    readonly name: "BracketsPlus";
    readonly sourceName: "brackets-plus";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e65048082eaf98ae9a510e67ee2df99fe06772afc782ba37696d9cbf4b428196";
    readonly origin: "stratis";
}, {
    readonly name: "BracketsSlash";
    readonly sourceName: "brackets-slash";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "7bb6e879485ea470eed40fd5dd2e08d04b2a27a87141543e67609e99bdbacacb";
    readonly origin: "stratis";
}, {
    readonly name: "BracketsTyping";
    readonly sourceName: "brackets-typing";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "c30f38dc985d5194689fbc62b0cd7dcc99fe4a3f3f248055bc426aaf3e94fb37";
    readonly origin: "stratis";
}, {
    readonly name: "BracketsX";
    readonly sourceName: "brackets-x";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "c6f873560fad965e6a8131a7a060c27ff04de75965a1b23e44aa77c263a051d0";
    readonly origin: "stratis";
}, {
    readonly name: "Browser";
    readonly sourceName: "browser";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "4d01ac58cdc860362112f77b8c141e5020680574daafa8e3ba61971eb5bd6eca";
    readonly origin: "stratis";
}, {
    readonly name: "BrowserCode";
    readonly sourceName: "browser-code";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "7312aea0bd2ca78a8a45ba3856e2492bbb20684d460fe042da14b983c7b729e7";
    readonly origin: "stratis";
}, {
    readonly name: "Calculator01";
    readonly sourceName: "calculator01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "38581ebc07cfbe649937cc960cff45a6ddce6bab8c93e4e6f7f475000834bf96";
    readonly origin: "stratis";
}, {
    readonly name: "Calculator02";
    readonly sourceName: "calculator02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "de63374c15308e5bdbe406c74bde75d15aa2d542a8024935924b2ba59fbd51d2";
    readonly origin: "stratis";
}, {
    readonly name: "Calculator02Alt2";
    readonly sourceName: "calculator021";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "de63374c15308e5bdbe406c74bde75d15aa2d542a8024935924b2ba59fbd51d2";
    readonly origin: "stratis";
}, {
    readonly name: "Calendar01";
    readonly sourceName: "calendar01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8170095d18b8da29f1e6cd82d9377f1367288e977dd84cc6bd4a2e6c2050cd7e";
    readonly origin: "stratis";
}, {
    readonly name: "Calendar02";
    readonly sourceName: "calendar02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "eeb04322f03bf9b856730d1548fbcefd53c27ef68ba9040b7f1c2c78c1a4486d";
    readonly origin: "stratis";
}, {
    readonly name: "Calendar03";
    readonly sourceName: "calendar03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "362945525a38ecb5f79163056e31990fb2b14fb257be270b48fabf5569ea8707";
    readonly origin: "stratis";
}, {
    readonly name: "Calendar04";
    readonly sourceName: "calendar04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "6ce1e5ed134dda0c093fb2f505f40f0c357092695cf171a91c3ba8e75127eeb8";
    readonly origin: "stratis";
}, {
    readonly name: "Calendar05";
    readonly sourceName: "calendar05";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "5dcd770dc0ad37fa576fdf98a6360cd6eebe50c5139f21379b861169ad77c706";
    readonly origin: "stratis";
}, {
    readonly name: "Calendar06";
    readonly sourceName: "calendar06";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "1f00cb762f5de72d24de28a3fee7fd670245bf88444d068c57ef4984f2456bd9";
    readonly origin: "stratis";
}, {
    readonly name: "Calendar07";
    readonly sourceName: "calendar07";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "3ec755e6308935cc9ec3c63e70cb8f252cda19f73a8370d74c91669bc138a255";
    readonly origin: "stratis";
}, {
    readonly name: "CalendarCheck";
    readonly sourceName: "calendar-check";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d714c7becf836908cecea5cd815207c0b6d261c6740c15019b5f27cfe383d759";
    readonly origin: "stratis";
}, {
    readonly name: "CalendarMinus";
    readonly sourceName: "calendar-minus";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "0cd3594f19ca63096b36136a9b1a687eb37deba4f5e67ddb3b7cb08503f00376";
    readonly origin: "stratis";
}, {
    readonly name: "CalendarNumber";
    readonly sourceName: "calendar-number";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9e3236a3282bcb04481b32c45d7848d73761ddbe0490106cc4e40546511000fa";
    readonly origin: "stratis";
}, {
    readonly name: "CalendarPlus";
    readonly sourceName: "calendar-plus";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "efad838300843b2ba610fdd318a3f7fa60a5ad312dedd27e624a8b79c79435b5";
    readonly origin: "stratis";
}, {
    readonly name: "Camera01";
    readonly sourceName: "camera01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "098d8891b39f7fb7d78e40798913f82e22021a0691d11892a82b0f24713fcbd8";
    readonly origin: "stratis";
}, {
    readonly name: "Camera02";
    readonly sourceName: "camera02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "86335dae2f9f1d2572d5d76a8708fd3fb6a4d64e612f5fc5f8b58980dc07ebea";
    readonly origin: "stratis";
}, {
    readonly name: "CameraLens";
    readonly sourceName: "camera-lens";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f2154e48c300f529e028f69af66d832f159058f27efe79dc7a70e4e81f5d19ac";
    readonly origin: "stratis";
}, {
    readonly name: "CameraOff";
    readonly sourceName: "camera-off";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "6aa892cab0b7ee8de3200ca2d51ad5582d954b79bb55f82bcbec4b56ae330933";
    readonly origin: "stratis";
}, {
    readonly name: "CancelLeft";
    readonly sourceName: "cancel-left";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "de4a513f88b5961020dcfd42812fbbcfff359b9aab81744f644cfe1aeb54c55d";
    readonly origin: "stratis";
}, {
    readonly name: "CancelRight";
    readonly sourceName: "cancel-right";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e3fdde1a1f7938bdd8c75a577381ea4a27065e00fa62deced432e80d4f63ea15";
    readonly origin: "stratis";
}, {
    readonly name: "Car";
    readonly sourceName: "car";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "cd24599d1540127451fe1755030788331b384493839f3e524d7d03046c32679b";
    readonly origin: "stratis";
}, {
    readonly name: "CarAlt2";
    readonly sourceName: "car1";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "92c094142609dc47983a00912a6ae6d4af5de0dea498e908875d43f6d52af010";
    readonly origin: "stratis";
}, {
    readonly name: "Card01";
    readonly sourceName: "card01";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "b58744dbb9aed02302a93f4076821eb5da908b7432ce998864fd3b0175c02000";
    readonly origin: "stratis";
}, {
    readonly name: "Card02";
    readonly sourceName: "card02";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "7552c9b05b4b2b2a135bb2c9213e1e66ef2dc7018148022c9069362fb05c475f";
    readonly origin: "stratis";
}, {
    readonly name: "CardAdd";
    readonly sourceName: "card-add";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "f3a6cf334266ae8c220071d8b18716835baedeba88ad422c85f43349275392e0";
    readonly origin: "stratis";
}, {
    readonly name: "CardCheck";
    readonly sourceName: "card-check";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "9571fd3cdca1ad00f510ea8bcdda6d52f2ba4b9f137b106215229805bdc390dd";
    readonly origin: "stratis";
}, {
    readonly name: "CardDown";
    readonly sourceName: "card-down";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "d99d9a8520862b603f4251b21b9b65c826d85ed640ef9b3ba3899ce7309c796f";
    readonly origin: "stratis";
}, {
    readonly name: "CardEdit";
    readonly sourceName: "card-edit";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "1ebe89f847497bf2fc9464e861197e8211a0280561783d5a80ac1fa9b66378a4";
    readonly origin: "stratis";
}, {
    readonly name: "CardLock";
    readonly sourceName: "card-lock";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "5dc9ac0256e80e30501dd4db4c6f9ea9bdd5647bac77c6739e6d9f32d5e48368";
    readonly origin: "stratis";
}, {
    readonly name: "CardMinus";
    readonly sourceName: "card-minus";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "10cd3f1f20cfc1f15ca354cd5d2ad9b5581edb584da1704f5f001a55ab2044ae";
    readonly origin: "stratis";
}, {
    readonly name: "CardNumber";
    readonly sourceName: "card-number";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "ee7ce150c22e89598392e914c7da26064b12a616e5008d12ba0f5518ddc4ff98";
    readonly origin: "stratis";
}, {
    readonly name: "CardShield";
    readonly sourceName: "card-shield";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "c0208abb4c24e05ff640c1f9979cb68d6cdd409ee2abbcc95384750169b13b31";
    readonly origin: "stratis";
}, {
    readonly name: "CardUp";
    readonly sourceName: "card-up";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "98002d1fa8c8dcd761ea0703ff611cb31ba41aeb212811a417d9355d90ab3f75";
    readonly origin: "stratis";
}, {
    readonly name: "CardX";
    readonly sourceName: "card-x";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "2f0a46b988bad5a69b1c21df4a596b08a104b7a17840c400143f1d79ed86d76a";
    readonly origin: "stratis";
}, {
    readonly name: "Cart";
    readonly sourceName: "cart";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "011a9760b5d9e5c7f66798660bc98b24a4904283a6fad2ccd33b10ca4d1912a6";
    readonly origin: "stratis";
}, {
    readonly name: "Center";
    readonly sourceName: "center";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "db91068919d69127f2fee5ebda9eebdf3a4354d594d001a7409a37cb78fe3648";
    readonly origin: "stratis";
}, {
    readonly name: "ChartBreakoutCircle";
    readonly sourceName: "chart-breakout-circle";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "ee3ebe10060b8a9ab34f8563ce9de4f66fcbbf2bd2bb1b7bdffc8117eef31ca3";
    readonly origin: "stratis";
}, {
    readonly name: "ChartBreakoutSquare";
    readonly sourceName: "chart-breakout-square";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "ff6d56030c64897c41ee2745b39935fc5dea751b1f55f1dc232abe22d265685e";
    readonly origin: "stratis";
}, {
    readonly name: "Check01";
    readonly sourceName: "check01";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "c6695d84b57b870b42e0bcededa677bc4d92ff3dc3e6f8aca1039971950953ac";
    readonly origin: "stratis";
}, {
    readonly name: "Check02";
    readonly sourceName: "check02";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "b51129d02cbc2e0accb6f0ed8386d9383bb2981857d8e8872e3d12a119d573ce";
    readonly origin: "stratis";
}, {
    readonly name: "CheckBroken";
    readonly sourceName: "check-broken";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "bb12206b36c133005caae0227227cae2133ab44897fabf2edee8d12ec69d3395";
    readonly origin: "stratis";
}, {
    readonly name: "CheckContained";
    readonly sourceName: "check-contained";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "7664c5ee90e5bb02934da1c900d5b3a090039dffd2d8b672637fb2dba081d515";
    readonly origin: "stratis";
}, {
    readonly name: "CheckSquareBroken";
    readonly sourceName: "check-square-broken";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "1834415b08fef154f27ff700ee0959a7d66158ffb7b2dd8c7acd4806a0155f1b";
    readonly origin: "stratis";
}, {
    readonly name: "CheckSquareContained";
    readonly sourceName: "check-square-contained";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "74bbff695b2bc445fa57cef42d980d4843570b6a0c8f3781ed6b10951fc0be3f";
    readonly origin: "stratis";
}, {
    readonly name: "ChevronDoubleDown";
    readonly sourceName: "chevron-double-down";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "708874f616a5f3e903da612a79ab2b2584e2ad794496b4e1057a29c51e3a2efd";
    readonly origin: "stratis";
}, {
    readonly name: "ChevronDoubleLeft";
    readonly sourceName: "chevron-double-left";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "759858f41e45f7ea004ac9f9a06ba7ff27de277937e323ebdf5e69b0d8637426";
    readonly origin: "stratis";
}, {
    readonly name: "ChevronDoubleRight";
    readonly sourceName: "chevron-double-right";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "b5013da125caed0e75650bbb985226b5ee11d4ce84a64c8ddba4b6367903acba";
    readonly origin: "stratis";
}, {
    readonly name: "ChevronDoubleUp";
    readonly sourceName: "chevron-double-up";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "8fca2e66813fee34062cfa913869a703aa94e3e3b89cc16bf8517b1f79d75c34";
    readonly origin: "stratis";
}, {
    readonly name: "ChevronDown";
    readonly sourceName: "chevron-down";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "10bc02c569910652d66a42199994a8650ac0773f244019a8b83268ea027516ae";
    readonly origin: "stratis";
}, {
    readonly name: "ChevronLeft";
    readonly sourceName: "chevron-left";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "32ea58e6ad2c93f175f4b6fdd2f3a20c65bebd18c24b50fdb64446578a43c2af";
    readonly origin: "stratis";
}, {
    readonly name: "ChevronRight";
    readonly sourceName: "chevron-right";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "5251f1be30de1b4f80c3a91722c9beea1b64b5168b4fb931c3a08f171763c867";
    readonly origin: "stratis";
}, {
    readonly name: "ChevronUp";
    readonly sourceName: "chevron-up";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "936b3459ff8f971919b6a6419d5149e94eef2b0ac4a5ccbde6ff677f9ffab740";
    readonly origin: "stratis";
}, {
    readonly name: "Chromecast";
    readonly sourceName: "chromecast";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "a442c81e9c4083a83f8e506a4a16fc32e264e0aee2bce2f75b4339e825023a4f";
    readonly origin: "stratis";
}, {
    readonly name: "Circle";
    readonly sourceName: "circle";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f43f42c2b36b6fba5d97e17d7191deacf65696a370399ab5b17996e8467dc61c";
    readonly origin: "stratis";
}, {
    readonly name: "Clock01";
    readonly sourceName: "clock01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "794ea1d7b45a5824d5fca01bf9e8b562f76de448f64a63fcfa7eb7eac375c148";
    readonly origin: "stratis";
}, {
    readonly name: "ClockBackward";
    readonly sourceName: "clock-backward";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "16d464dc38fdc58a9ab38c125149aea1151d31596f26a39607205798f2209379";
    readonly origin: "stratis";
}, {
    readonly name: "ClockCheck";
    readonly sourceName: "clock-check";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e9f58980f1b9b6a740bfbdc80ec2d55f4526054d9cff6669da18d30ff15967b0";
    readonly origin: "stratis";
}, {
    readonly name: "ClockForward";
    readonly sourceName: "clock-forward";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "59cdc7141ea3cbac3c2d9dafd2bbe33fcc5d72cd492b87ace97077c34f85d5ee";
    readonly origin: "stratis";
}, {
    readonly name: "ClockPlus";
    readonly sourceName: "clock-plus";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e2dfda745ad45a4a09d4c75b45b9dd5c3597df001a3194167183759fdd922e73";
    readonly origin: "stratis";
}, {
    readonly name: "Close";
    readonly sourceName: "close";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "5f9d665fafd4c27b484b9220a97d798f62ac78867394618c6d5907a46d719fe9";
    readonly origin: "stratis";
}, {
    readonly name: "Cloud01";
    readonly sourceName: "cloud01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "7a56e7bc1e3d52279f035f1cb25cd472f0b3f782577450f8d4778946897d9bfd";
    readonly origin: "stratis";
}, {
    readonly name: "Cloud02";
    readonly sourceName: "cloud02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "b3f4db2f34645197adf57795a5d2a7a1d7c0deb7ffaf84f8c17d72f0d6d674cb";
    readonly origin: "stratis";
}, {
    readonly name: "Cloud03";
    readonly sourceName: "cloud03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8d91b3e760c695b7af3a8fc2916e6ef96bfcede71a0fa41fe2b4bc12b2384d17";
    readonly origin: "stratis";
}, {
    readonly name: "Cloud04";
    readonly sourceName: "cloud04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "73eee534ccaa5b4e53399dd93430157627297edbec87bc35f975bac3c325fa1c";
    readonly origin: "stratis";
}, {
    readonly name: "CloudLightning";
    readonly sourceName: "cloud-lightning";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "498cc1766463d5a709f76f139cb16ffe60967371c7f54ace274eae3dc27f8e3c";
    readonly origin: "stratis";
}, {
    readonly name: "CloudRain";
    readonly sourceName: "cloud-rain";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "43f651996cf0d80bcfe7cc4e02a2a79b359e2e352c1d96ffddee7b806faae2e8";
    readonly origin: "stratis";
}, {
    readonly name: "CloudSnow";
    readonly sourceName: "cloud-snow";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f841db47bc1a511d29fd6fd16fc26b32bb3490af9d824bc8a31b6eb5f5ffbbbb";
    readonly origin: "stratis";
}, {
    readonly name: "CloudSun";
    readonly sourceName: "cloud-sun";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "b2c008c8a730e008d0cead1e36e5d9cdcf42451469e8cb61d0f1146b2d529e3b";
    readonly origin: "stratis";
}, {
    readonly name: "Code01";
    readonly sourceName: "code01";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "5699f9d3f7b07b40fd0c71f1f20db7eb5fd2a889c5f096ef148a9022594bc3f5";
    readonly origin: "stratis";
}, {
    readonly name: "Code02";
    readonly sourceName: "code02";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "278fa841ae6ffbfe5be9479c0f9af4a8776720f69968a55aaecabfd17307e2e2";
    readonly origin: "stratis";
}, {
    readonly name: "Code03";
    readonly sourceName: "code03";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "b3f0fc96237452f8fcfb7a43d968e6216f35c7f8427467411acc8566e079ad47";
    readonly origin: "stratis";
}, {
    readonly name: "Code04";
    readonly sourceName: "code04";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "5699f9d3f7b07b40fd0c71f1f20db7eb5fd2a889c5f096ef148a9022594bc3f5";
    readonly origin: "stratis";
}, {
    readonly name: "CoinBroken";
    readonly sourceName: "coin-broken";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "59746d0a4dd4c3de88344d8ee8b2997e5040d511c3b600d2aea9f1d03d318901";
    readonly origin: "stratis";
}, {
    readonly name: "CoinHand";
    readonly sourceName: "coin-hand";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "bd14811358df7fd5a34d1ab5505947ccb09dc99e0ae3215fb4aea5b3c3434382";
    readonly origin: "stratis";
}, {
    readonly name: "CoinNumber";
    readonly sourceName: "coin-number";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "ac95b357a007944672e4bcdc75a0d8eda03eb3dd5c21617a8f752d7d4d2b846c";
    readonly origin: "stratis";
}, {
    readonly name: "Coins";
    readonly sourceName: "coins";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "6afe2b7729a1721ff96d7de0638f6c5db25486edb9d29ae9032f12b12088854e";
    readonly origin: "stratis";
}, {
    readonly name: "CoinsRotate";
    readonly sourceName: "coins-rotate";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "fc65a82d48e89687d1145ec6419f470eb1c1091e197ae218dd377fbe1fe9a0bb";
    readonly origin: "stratis";
}, {
    readonly name: "CoinUnbroken";
    readonly sourceName: "coin-unbroken";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "88a5c72e56723c6acb77732be59c50ff205b8ee04220998f5a2ff81889292ca7";
    readonly origin: "stratis";
}, {
    readonly name: "ColorPicker";
    readonly sourceName: "color-picker";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ed1bcb54c0103c3e5ea863eb9659e06f2aef97e0ceeff0a26ba4f6807c392dd2";
    readonly origin: "stratis";
}, {
    readonly name: "Colors01";
    readonly sourceName: "colors01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "c6a763e684b5b214e9eb461791125b91c0593734937042846a33d64370f18a4f";
    readonly origin: "stratis";
}, {
    readonly name: "Colors02";
    readonly sourceName: "colors02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d2632ac2f4ebf98dcad0523623fa648d14827ee1fd32f809db90af38fbeabb56";
    readonly origin: "stratis";
}, {
    readonly name: "ColorSwatch01";
    readonly sourceName: "color-swatch01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9c4b3295844e8a2c58724ecf7e1d1475dd32afbe39a2b4749923db017b1609be";
    readonly origin: "stratis";
}, {
    readonly name: "ColorSwatch02";
    readonly sourceName: "color-swatch02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "df28e74f003c37467512731b439990fb835aaf03669a8351c23a17be47e2616e";
    readonly origin: "stratis";
}, {
    readonly name: "ColumnHorizontal01";
    readonly sourceName: "column-horizontal01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "246f89247660222529edd7b8b8a87c8b3f6c2bafd78f36bc843fac1988c90a72";
    readonly origin: "stratis";
}, {
    readonly name: "ColumnHorizontal02";
    readonly sourceName: "column-horizontal02";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "8e781ca74cf401d419f1d7c79bc1c08b9e285529ef24adff9b9348724e23443c";
    readonly origin: "stratis";
}, {
    readonly name: "ColumnHorizontal03";
    readonly sourceName: "column-horizontal03";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "9260780196778edbfdc06a9b70e2472195767a199af0cc42e4e0867322864ad3";
    readonly origin: "stratis";
}, {
    readonly name: "ColumnVertical01";
    readonly sourceName: "column-vertical01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "cd8338c5c9012346630f7e52992cef529867ce0e0959ab4d23dc19e39f502f67";
    readonly origin: "stratis";
}, {
    readonly name: "ColumnVertical02";
    readonly sourceName: "column-vertical02";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "e6f125bdf8fd9b8ce258dd62e7690cf6c1002f97873246393b34eb39c5ebd24c";
    readonly origin: "stratis";
}, {
    readonly name: "ColumnVertical03";
    readonly sourceName: "column-vertical03";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "300c1afaef3da9b53a770ba73b8c827364ddf2d2455cbdb2466bb8c2090a885b";
    readonly origin: "stratis";
}, {
    readonly name: "Compare";
    readonly sourceName: "compare";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ded38e8c6b487f69f7ff527ffdab46f1daf9b57dcb55fbf95b3f7444e43ead21";
    readonly origin: "stratis";
}, {
    readonly name: "Compass";
    readonly sourceName: "compass";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "b0ee00d2fb016da080c82809ae3896fa153029d0482b4681cd18c9f2e5b4fb32";
    readonly origin: "stratis";
}, {
    readonly name: "CompassAlt2";
    readonly sourceName: "compass1";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "cafd6832fe55d89ae0537086f236cf3dfab83aa2fffffed9cd0ebd02d64c8c5c";
    readonly origin: "stratis";
}, {
    readonly name: "CompassAlt3";
    readonly sourceName: "compass2";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "870d7d48825536a6583a5c47e89365c337d9f9fe1b8a6b5e9e49ed64801778ff";
    readonly origin: "stratis";
}, {
    readonly name: "Component";
    readonly sourceName: "component";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "26b038b43916edd622df789e412c1fd99e056044f411fe27ceeed609e9e7739d";
    readonly origin: "stratis";
}, {
    readonly name: "Computer";
    readonly sourceName: "computer";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "c2084dcd25449094b5fa0549c5ea324c0cfd3c7e05d197d0c3b17ea2d631aecb";
    readonly origin: "stratis";
}, {
    readonly name: "Contrast";
    readonly sourceName: "contrast";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "954509dbf5af5a4417f163142139c500db969285c337a5d56142e6a6c4a45200";
    readonly origin: "stratis";
}, {
    readonly name: "CopyLeft";
    readonly sourceName: "copy-left";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "5bfe2e50e1a33dc546bb70a3ccba52abcfd37f70e383f9ba6ca6cdf3ae0580f3";
    readonly origin: "stratis";
}, {
    readonly name: "CopyRight";
    readonly sourceName: "copy-right";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "1bc6ee7e04fdb8aa1585f279ac2f439e575a22256c708f517fdbe50d5092b028";
    readonly origin: "stratis";
}, {
    readonly name: "Crop01";
    readonly sourceName: "crop01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8ce0e5aa8347cc511049ce9cf762bbe27c65db263f687fd5f3fde86bd90ad12d";
    readonly origin: "stratis";
}, {
    readonly name: "Crop02";
    readonly sourceName: "crop02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "6adb602769ad809651c6b696e771b91c028f061232351e8415dff75ba3c91dbe";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyBath";
    readonly sourceName: "currency-bath";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "fb9ff92b7d20034a0cc44f14a4824f745c8c448d1929a4aebd991027cda89926";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyBitcoin";
    readonly sourceName: "currency-bitcoin";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "d7a18a018a7161c1405c597e33cbe85175c3da74959cc26a34e7c78465852446";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyCent";
    readonly sourceName: "currency-cent";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "9b246ea47caa81b86b08c43343fe2b25b3fa5a0a3bd4ad9f6381b484144fa63c";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyCoinBath";
    readonly sourceName: "currency-coin-bath";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "94b334a18237dd0084e52dd023ddb741ce1ea3cd22a7ff1157044f50da18f56f";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyCoinBitcoin";
    readonly sourceName: "currency-coin-bitcoin";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "619cb13d2d74c0429b50e9ea3ac552486af77a36692337ba68305395bbb4c7b7";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyCoinCent";
    readonly sourceName: "currency-coin-cent";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "8e6db6e7c4d9b725f5baec1092837682f9c9152f376f768ab6203a658b7534c2";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyCoinDollar";
    readonly sourceName: "currency-coin-dollar";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "acd7642689eb7b82242f3cee87958348ad58268589dfddc8a1a0cc5ed6bf8bb8";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyCoinEuro";
    readonly sourceName: "currency-coin-euro";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "4e57ccbce3761d8a5047840bba5920699f0c188ebb21c041e623a1cf130a112a";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyCoinPound";
    readonly sourceName: "currency-coin-pound";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "90c8bc9d69b8e92ba6ce831e07dacbb4ea35f730a2216f2c8ad9f0f80d88bdc0";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyCoinRubel";
    readonly sourceName: "currency-coin-rubel";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "5478b8603563c151b14b0f1c74f6d51f60a16e82bbc954b4261994d19479d24d";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyCoinRupee";
    readonly sourceName: "currency-coin-rupee";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "15a59e1daab75b108e119cedf20dc65691126d719c663a7af4d00fbb096be819";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyCoinYen";
    readonly sourceName: "currency-coin-yen";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "9350cbf17e41db69eb06694ff499e1f932d54d1f101004dcd2b675227d65676a";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyDollar";
    readonly sourceName: "currency-dollar";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "d29c52684c0169509e749d7772c87b71c2e1c41ec8af0ee330be4d1cf85196d3";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyEuro";
    readonly sourceName: "currency-euro";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "cdd42f8be977d6b555c78ffa9587588cac2397d89d5d31928ac5405b95f1360f";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyPound";
    readonly sourceName: "currency-pound";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "77ee0ecf0eab69f35cbbae029ba5b6783bc18c5a1fed565d6d08c7d320470521";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyRubel";
    readonly sourceName: "currency-rubel";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "07284807a2cc37d0891f51252dee6864f5e5fe668a90cee7695c1b717ba50cc2";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyRupee";
    readonly sourceName: "currency-rupee";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "c1d2cc50383279da0b88050898afd7a760acb51a87ee2ca686e487e44560cbcf";
    readonly origin: "stratis";
}, {
    readonly name: "CurrencyYen";
    readonly sourceName: "currency-yen";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "e05d0c55297a91d4cc35e62e89be332ccc036510c76f01c49c97dfd77747ab14";
    readonly origin: "stratis";
}, {
    readonly name: "Cursor01";
    readonly sourceName: "cursor01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "1734113080ee89ebd6371e77306dc3d8ea4eb5e6c131ac6c748388f98e9b4c4a";
    readonly origin: "stratis";
}, {
    readonly name: "Cursor02";
    readonly sourceName: "cursor02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "fe6d9262bfee23b8d6ae7283f116993da0480074dd794cd183fd1a016552176b";
    readonly origin: "stratis";
}, {
    readonly name: "Cursor03";
    readonly sourceName: "cursor03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "0783b5bc51645654c3230f66563e9d0ff5a157f7967de6538227c00b232f1f11";
    readonly origin: "stratis";
}, {
    readonly name: "Cursor04";
    readonly sourceName: "cursor04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "257e6ccc138544c5a35e3d502b72ef9725af48fd84958e10d8e2aebd71ff1fe7";
    readonly origin: "stratis";
}, {
    readonly name: "Cursor05";
    readonly sourceName: "cursor05";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "221549e1e80e22138fb44b415ad038ffd505f20a51599fbc26c33002cca322e8";
    readonly origin: "stratis";
}, {
    readonly name: "Cursor06";
    readonly sourceName: "cursor06";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "78fa59b199092accf1c040e72847625d0b1674e2dd7c5700ed45bce6c49a4c00";
    readonly origin: "stratis";
}, {
    readonly name: "CursorArrow";
    readonly sourceName: "cursor-arrow";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "0d25c97b7b7e351eb19999800e6d9b69f7376f6e48f3fd601f320d04b7c63679";
    readonly origin: "stratis";
}, {
    readonly name: "Dash";
    readonly sourceName: "dash";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f7d0cd6d534de550e357b179d6cd2d5bf4516d5a233f4454920b4dc1cbd518c9";
    readonly origin: "stratis";
}, {
    readonly name: "Data01";
    readonly sourceName: "data01";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "38b8b53d602dc90e9540bd4fba857308c5c381509c3c0e7c811c9b5f40437831";
    readonly origin: "stratis";
}, {
    readonly name: "Data02";
    readonly sourceName: "data02";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "fe544e27dc0b2485297e6121137501f8f611d0bad815a54b1debd71d74285155";
    readonly origin: "stratis";
}, {
    readonly name: "Data03";
    readonly sourceName: "data03";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "5d0f6128ecaf55f5dda70f0fe8decfe5cc5ee29d363c6f9c36c648c77163b7d3";
    readonly origin: "stratis";
}, {
    readonly name: "Data04";
    readonly sourceName: "data04";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "bc7d8a6b7b628aee9aeb12c945f0a450c63bf4a9b4301083b333dd851af8ef67";
    readonly origin: "stratis";
}, {
    readonly name: "Delete";
    readonly sourceName: "delete";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "5309fa22b9c2e1d86d78891b7b302a6d744bd806721dd39c7d5103e0d2d8a1b5";
    readonly origin: "stratis";
}, {
    readonly name: "Delivery";
    readonly sourceName: "delivery";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "bf11ab7590b8827d3a45d4862b35a83fe85569c865dbca64c71e7231072713d9";
    readonly origin: "stratis";
}, {
    readonly name: "Diamond";
    readonly sourceName: "diamond";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e31eb1c1c34b06a501e755acb492309c39773c619dd6005b3fcce6d8cd695b36";
    readonly origin: "stratis";
}, {
    readonly name: "DiamondAlt2";
    readonly sourceName: "diamond1";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "b17b202c9583d34304994a12564ca2ae01d697b403647e6eb2dc4bb790a15b55";
    readonly origin: "stratis";
}, {
    readonly name: "Disc";
    readonly sourceName: "disc";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "848d7c3e29cefa5d3227a0c8c0d82afbf8a5990f5b72194905e8a2741113c9bf";
    readonly origin: "stratis";
}, {
    readonly name: "DiscountCircle";
    readonly sourceName: "discount-circle";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "215842fe0bcaef5ccebc7c14ab99419201bbdb2ca6dd6b8e21e8f6d0552a21fd";
    readonly origin: "stratis";
}, {
    readonly name: "DiscountSquare";
    readonly sourceName: "discount-square";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "aa2d889f65eb18825757838896db2a2afbd67efee15e668d70bfba87cec5e929";
    readonly origin: "stratis";
}, {
    readonly name: "DiscountStar01";
    readonly sourceName: "discount-star01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "37d324817d4b3c201c520c70464409580c51efd7afadf3870550aad5fe7bd030";
    readonly origin: "stratis";
}, {
    readonly name: "DiscountStar02";
    readonly sourceName: "discount-star02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "1edbe687146b1f1b271b704d173c9ac71b8bc74c861ab3768b13090d0ddc8b4b";
    readonly origin: "stratis";
}, {
    readonly name: "DiscountStar03";
    readonly sourceName: "discount-star03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "1dfe2ca5aa4602ead664849fb864d716a29e2da3b565968ce638f9b1635b473e";
    readonly origin: "stratis";
}, {
    readonly name: "Divider";
    readonly sourceName: "divider";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e7d516cd5a8550d3640ecd1f3161fbe373366b264c251076b6da0e008eb9fe9e";
    readonly origin: "stratis";
}, {
    readonly name: "DotHorizontal";
    readonly sourceName: "dot-horizontal";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "a517da8ee92a55df49630dc5313146a747ec6e96621b54e5a9a96006c0301a4d";
    readonly origin: "stratis";
}, {
    readonly name: "DotVertical";
    readonly sourceName: "dot-vertical";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "eb2a298c33cd2e31addf642b405366e26a4eca73d21f51b86764c4ed998ca974";
    readonly origin: "stratis";
}, {
    readonly name: "DownArrow";
    readonly sourceName: "down-arrow";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "cb10d5be330e961f41e05b38c74a70f37a6b7a129f2e51326e98824b4324c617";
    readonly origin: "stratis";
}, {
    readonly name: "DownArrowSm";
    readonly sourceName: "down-arrow-sm";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "87a9865463dc2f1e7b0b3cf52823193be5876a2e735a5b26665e06e6e048bff8";
    readonly origin: "stratis";
}, {
    readonly name: "Download";
    readonly sourceName: "download";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "0646e9942691002e0d5475586d431964329a40465ed614e9d4f55dff78a5e459";
    readonly origin: "stratis";
}, {
    readonly name: "Download01";
    readonly sourceName: "download01";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "0db84c6bfd6f69742cf38a5b189c0c9bdf41764e44c4121483e229f0f0df3e96";
    readonly origin: "stratis";
}, {
    readonly name: "Download02";
    readonly sourceName: "download02";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "1d070d4baffa5d4082d5e0abaf262860974f708d11989a6b4637af1488304114";
    readonly origin: "stratis";
}, {
    readonly name: "Drop";
    readonly sourceName: "drop";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d6f0f6b002022693f94c11d6f9dbe31ae2e49521d13b012c83eedb3dd96fd600";
    readonly origin: "stratis";
}, {
    readonly name: "DropAlt2";
    readonly sourceName: "drop1";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "818c60da74b7fcc5f3a4fd0cf19770f46a618c16c9f13d4efb6dbd6b5044187c";
    readonly origin: "stratis";
}, {
    readonly name: "Edit01";
    readonly sourceName: "edit01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "6c60c76412335ec45f235375deca7bda7a600732fa193e8b3946beeac4279820";
    readonly origin: "stratis";
}, {
    readonly name: "Edit02";
    readonly sourceName: "edit02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d9f95a52e1b7f8d5e601b49daee1ce113fa2ae456cf41d524b11cca203c0d620";
    readonly origin: "stratis";
}, {
    readonly name: "Edit03";
    readonly sourceName: "edit03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "26ec07e4a8a09beb234429947ca643126d4cdd361fecd328c0ad5ddde9b51563";
    readonly origin: "stratis";
}, {
    readonly name: "Edit04";
    readonly sourceName: "edit04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "43e74ff6988d70fc21cffe20b42d44a63b4eedd38de87310ea078c7da323e15f";
    readonly origin: "stratis";
}, {
    readonly name: "EditContained";
    readonly sourceName: "edit-contained";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "98e837f2c917b6bee657ba4bc881605d0dd0c050d4c3ce1cb6284f6cff8627e2";
    readonly origin: "stratis";
}, {
    readonly name: "Email";
    readonly sourceName: "email";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "df6e375c48bbe21cc5dadff1a66e811cd4bd1ea15e6a6ec6380f468617fea2d1";
    readonly origin: "stratis";
}, {
    readonly name: "Embed";
    readonly sourceName: "embed";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "c252589f47768972c82c61d1ce59548f6bd98a75f5df7f7083d9e8f40a092092";
    readonly origin: "stratis";
}, {
    readonly name: "Equals";
    readonly sourceName: "equals";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "379d9f8c45f831b7963956cc59b338379b1676cce7d1d5c21dd6d4144f432927";
    readonly origin: "stratis";
}, {
    readonly name: "EqualsNot";
    readonly sourceName: "equals-not";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "5e6528dd7d096b6f3b66468245fce767136933b0266b2f590472c1fcaaefbe80";
    readonly origin: "stratis";
}, {
    readonly name: "Eraser01";
    readonly sourceName: "eraser01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "4f63546db52e6d5e8c0e74b163f1d6cff622a88f27501345cd9bc9bc9d6a5a94";
    readonly origin: "stratis";
}, {
    readonly name: "Eraser02";
    readonly sourceName: "eraser02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "0946c2a59a099427027f27a7e58334ba35c3da85ce571203c83b7bd4abb3cc9f";
    readonly origin: "stratis";
}, {
    readonly name: "Expand";
    readonly sourceName: "expand";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9dd1d19ede420d1aba41f47ecef244b7fcd12d0fc23058414ea8fd54f097df56";
    readonly origin: "stratis";
}, {
    readonly name: "Expand02";
    readonly sourceName: "expand02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "6299a6c711edb6f4fb3bb6281a81b2522eb57830683567d761a843f25d33b560";
    readonly origin: "stratis";
}, {
    readonly name: "Eye";
    readonly sourceName: "eye";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "30cfe667d8b23dea07ea310150113d79ba5888f30cb60a4ef31b7c0fcd4fd2ad";
    readonly origin: "extra";
}, {
    readonly name: "EyeClosed";
    readonly sourceName: "eye-closed";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d8c1c01f36c1c91e25606af2855dd7b637edfce679c1189917177e8995e89bc7";
    readonly origin: "stratis";
}, {
    readonly name: "EyeOpen";
    readonly sourceName: "eye-open";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "6a8ead3d731a7acd0717bfc5382575a8833c3c1e396c2052b6e8347ab217ed65";
    readonly origin: "stratis";
}, {
    readonly name: "FaceId01";
    readonly sourceName: "face-id01";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "487a3b158ac38f833fbfcbdb204ef68712e73f5dff8e0135e97ed922bd80c432";
    readonly origin: "stratis";
}, {
    readonly name: "FaceId02";
    readonly sourceName: "face-id02";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "e248224618a133bbec8b517a0b8162ea8cbaaa59a73af6a3058a771576c6954d";
    readonly origin: "stratis";
}, {
    readonly name: "FastBackward";
    readonly sourceName: "fast-backward";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "00167f06229351519a6ee517a2cd46bb0ca4a35b34aca3cb8f37393cc4a9434a";
    readonly origin: "stratis";
}, {
    readonly name: "FastForward";
    readonly sourceName: "fast-forward";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d4d4a8ed9782b70c83d9c446e1679f6677d03c8c28f40068dcbef47f76ecb281";
    readonly origin: "stratis";
}, {
    readonly name: "Favourite";
    readonly sourceName: "favourite";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ca765395b135a040b86563c3fb6196f722d124c0274429080919783ba0520b4d";
    readonly origin: "stratis";
}, {
    readonly name: "Feather01";
    readonly sourceName: "feather01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "2c9de0714a236b95a07ab21bc058a5685c8432c360bad668f56232f32c8901e6";
    readonly origin: "stratis";
}, {
    readonly name: "Feather02";
    readonly sourceName: "feather02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d1561d2b92277a0a738e55c493c13a4ce09edddaa20fc7ce3cb827d131c1c098";
    readonly origin: "stratis";
}, {
    readonly name: "File";
    readonly sourceName: "file";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "189f8971b161b0fcbc57934c481a72cfd9b9cdd9cf56205a649186562843e36e";
    readonly origin: "stratis";
}, {
    readonly name: "File01";
    readonly sourceName: "file01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "06db09b8b1dded9efd2c9f0152ab11e893dfdf412007f9e7a2690503f85f4162";
    readonly origin: "stratis";
}, {
    readonly name: "File02";
    readonly sourceName: "file02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "d474fe37c509ca0342e9559cbdb7d7fa24c92d015818eb6a228c5673b861db74";
    readonly origin: "stratis";
}, {
    readonly name: "File03";
    readonly sourceName: "file03";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "aba12058f98d733639125caf9d99d2f76da0b962f93af119912d0fe588c29d9f";
    readonly origin: "stratis";
}, {
    readonly name: "File04";
    readonly sourceName: "file04";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "a2b359134bea9a5454e1dc72c0d8e913f61f1aa53c12cf73bb1a0e4d2d8960f9";
    readonly origin: "stratis";
}, {
    readonly name: "File05";
    readonly sourceName: "file05";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "fb000333f24a806dc9024ae2c2eae59548ad18a0a1b3d0658247695e30aa9152";
    readonly origin: "stratis";
}, {
    readonly name: "File06";
    readonly sourceName: "file06";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "5d6cd42f5d2f7c06f7150e5d917ce327d192d7c652d6a83f20ae9bb84486ac4d";
    readonly origin: "stratis";
}, {
    readonly name: "FileAttach01";
    readonly sourceName: "file-attach01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "6abb24d0d460ab4900e92d345ce37896eb7e19560a22d3a3ab79df7acec1eefe";
    readonly origin: "stratis";
}, {
    readonly name: "FileAttach02";
    readonly sourceName: "file-attach02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "4660a967f984584e988c05b69463667cb229ad3a0daff5151f384b90f70e7b96";
    readonly origin: "stratis";
}, {
    readonly name: "FileAttach03";
    readonly sourceName: "file-attach03";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "5e5b1dc3db7422cc0f88e8500fae3f63ee4cc3190242b97f37034e00e37d66d0";
    readonly origin: "stratis";
}, {
    readonly name: "FileBranch";
    readonly sourceName: "file-branch";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "2a86a1cb6e4502b13587bf9aa18253471dd3bf50ef9dd614c2dc9db9d5594a39";
    readonly origin: "stratis";
}, {
    readonly name: "FileCheck01";
    readonly sourceName: "file-check01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "465be28e00ad3990f2721059f1855b41e536664aa06b377b029815d7535bccec";
    readonly origin: "stratis";
}, {
    readonly name: "FileCheck02";
    readonly sourceName: "file-check02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "5b2624404aafc01cf8a0ae2b40a57cbaf7ea35c7fbe21207c1fbeb34d5568947";
    readonly origin: "stratis";
}, {
    readonly name: "FileCode";
    readonly sourceName: "file-code";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "203bd6ad92e3e57e6e448335124d02a4616621427577f24fe4ba322a2053249e";
    readonly origin: "stratis";
}, {
    readonly name: "FileDown01";
    readonly sourceName: "file-down01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "c39e4af44a2cd6fda28ee8701d205dd7ea7916bb91bffcfbacf5278559c91b00";
    readonly origin: "stratis";
}, {
    readonly name: "FileDown02";
    readonly sourceName: "file-down02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "856ab37dc152551d2d49381bdc73df555f7ed86423704e297bcd84d535c224d6";
    readonly origin: "stratis";
}, {
    readonly name: "FileEdit01";
    readonly sourceName: "file-edit01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "58e81a07e0dcf25879968b4e85aa0fe29c4ba4214f09ee153bd97352008531b8";
    readonly origin: "stratis";
}, {
    readonly name: "FileEdit02";
    readonly sourceName: "file-edit02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "68dc0957a32a410efd2e8e555872c54dc63cc4c6bced315ef6d2df5540d8568e";
    readonly origin: "stratis";
}, {
    readonly name: "FileEye01";
    readonly sourceName: "file-eye01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "e8c6117fe85fcd7669665e3f38d293af9b579bcd9c65e9a418b5bc08b195d1e8";
    readonly origin: "stratis";
}, {
    readonly name: "FileEye02";
    readonly sourceName: "file-eye02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "649ee2e90836a5c7909c61e55055ed1e1e4554992e3a734fbbe5ad3f095c034e";
    readonly origin: "stratis";
}, {
    readonly name: "FileLock01";
    readonly sourceName: "file-lock01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "1751865bf37f30bc092a3d6ce22c8a399e5e090c09c0d4f3b9fd441a277601c4";
    readonly origin: "stratis";
}, {
    readonly name: "FileLock02";
    readonly sourceName: "file-lock02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "34d0deeb9a62e0e4b0c1949aa841c4c40f6a4f2008ef3cb47ecda4381cfd9c1b";
    readonly origin: "stratis";
}, {
    readonly name: "FileLock03";
    readonly sourceName: "file-lock03";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "85dfc47de1bb28df23f1af9aea724a00364c3e5505643287c6ecfd883efb9380";
    readonly origin: "stratis";
}, {
    readonly name: "FileMinus01";
    readonly sourceName: "file-minus01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "d04ebb5cc59ed1ecbdf324e1da36d39791f7930099adc9e75185db6c2042ffc3";
    readonly origin: "stratis";
}, {
    readonly name: "FileMinus02";
    readonly sourceName: "file-minus02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "ad88164dadb46b0d700364eec65345aead4edcf59f90ad536bc8468fb3c2bdeb";
    readonly origin: "stratis";
}, {
    readonly name: "FileMultiple";
    readonly sourceName: "file-multiple";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "42d37aec81c7fd7b545bf3e231d43b9c0aae981848e4ba1d0de9b557d2ba3d9e";
    readonly origin: "stratis";
}, {
    readonly name: "FileNone";
    readonly sourceName: "file-none";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "e48b2f498b6a44d58dbb5a173a21baffa84167fcf2490b4695712b802101f0ca";
    readonly origin: "stratis";
}, {
    readonly name: "FilePlus01";
    readonly sourceName: "file-plus01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "0fed66b4b894ab3fb810bfb798ec44f6934099e06e37ecc1b77af0237ca4fffb";
    readonly origin: "stratis";
}, {
    readonly name: "FilePlus02";
    readonly sourceName: "file-plus02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "78bfb2163739beeb3d2137363609bb373c96d8ccb625fb41bcb88a944be43b05";
    readonly origin: "stratis";
}, {
    readonly name: "FileQuestion01";
    readonly sourceName: "file-question01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "64b062d2e4263cc38fd633db6a491228d235c89dbfff1bbe8488c20f14e8d702";
    readonly origin: "stratis";
}, {
    readonly name: "FileQuestion02";
    readonly sourceName: "file-question02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "b2abb037841513368def762a19c14652b313caf6767c9416f580aaccd602bd50";
    readonly origin: "stratis";
}, {
    readonly name: "FileReturn01";
    readonly sourceName: "file-return01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "e86a6db0c5f01342046b50effc572138ea4821b79d5e1fb819cdeebff8c26a50";
    readonly origin: "stratis";
}, {
    readonly name: "FileReturn02";
    readonly sourceName: "file-return02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "57d75f488ab90ce482fcceddf51dcf76c143d57bb2a68dbbac58a0d78bcf4fb1";
    readonly origin: "stratis";
}, {
    readonly name: "FileSearch01";
    readonly sourceName: "file-search01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "739423f204cdc3395eb08e06f6c9087bf1e0b32bef957421482a19c8d31b40fd";
    readonly origin: "stratis";
}, {
    readonly name: "FileSearch02";
    readonly sourceName: "file-search02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "bd9dd4098f71d4ad8c885ba6f869cece861ee8ab01a27fdb87df482e33fa8a32";
    readonly origin: "stratis";
}, {
    readonly name: "FileShield01";
    readonly sourceName: "file-shield01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "ee8e86fd56e71e25e34e15db6afdba3eb9b801f866657633fcb88e816ea477e6";
    readonly origin: "stratis";
}, {
    readonly name: "FileShield02";
    readonly sourceName: "file-shield02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "8e55c46c5f6604be557a33b56a9d11152fc1eff3f30eecddc0d6f2f89ebbda7d";
    readonly origin: "stratis";
}, {
    readonly name: "FileShield03";
    readonly sourceName: "file-shield03";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "2ed5a314ad0af564c2fe033ab4d8d55f39ec09dc03e52786c74e9650291a83b3";
    readonly origin: "stratis";
}, {
    readonly name: "FileShred";
    readonly sourceName: "file-shred";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "94b08fd636eddefae4b9f56f31ae88d9d9574c51fb6131133432de674f3914b0";
    readonly origin: "stratis";
}, {
    readonly name: "FileUp01";
    readonly sourceName: "file-up01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "4bb25abeee8d102af58d1ee682afa5d16d17a3b7337dba368a01b0fdcae5b52d";
    readonly origin: "stratis";
}, {
    readonly name: "FileUp02";
    readonly sourceName: "file-up02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "c7879e8567d39a2da96da5dc1ec55a84701ac2aa00461574e6db19e555eea4d9";
    readonly origin: "stratis";
}, {
    readonly name: "FileX02";
    readonly sourceName: "file-x02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "e866d386c672b3b90e90543f0b60e7bcab67d7cba146135bf8ce7178b0e3c82e";
    readonly origin: "stratis";
}, {
    readonly name: "Filter";
    readonly sourceName: "filter";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8f83532ed08e21374bd9a4d27cd2a704c3b5ff02f962ef4382c5c779a6d6bc15";
    readonly origin: "stratis";
}, {
    readonly name: "Fingerpint01";
    readonly sourceName: "fingerpint01";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "58add0fcd0b3127e33edd2aa5b78051c7ac67467db3f35c8ae1dab04d12981aa";
    readonly origin: "stratis";
}, {
    readonly name: "Fingerpint02";
    readonly sourceName: "fingerpint02";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "b21a7f5ae491ff3d7dd16891a8cad4adb85294a688f055748965f5071331ec18";
    readonly origin: "stratis";
}, {
    readonly name: "Flame01";
    readonly sourceName: "flame01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9751ed61861c17add529f1e4d7e1a173ac7b2bca10e6ec8aea809a1ad5a717a9";
    readonly origin: "stratis";
}, {
    readonly name: "FlashOff";
    readonly sourceName: "flash-off";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "095f4ef13f671ea0799b92a16fe95457b56b44327cfb0342bdfbb1f0dea6f54e";
    readonly origin: "stratis";
}, {
    readonly name: "FlashOn";
    readonly sourceName: "flash-on";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d05924b4935f3bbb1a836ab9fb719a6bf8be1f6e99e293d5c946184a1f0c53b9";
    readonly origin: "stratis";
}, {
    readonly name: "FlexAlignBottom01";
    readonly sourceName: "flex-align-bottom01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "cc0315c5bd5e39fdfa5dc07b50934358a72af18f57cbc71630c9e2f835074d31";
    readonly origin: "stratis";
}, {
    readonly name: "FlexAlignCenter01";
    readonly sourceName: "flex-align-center01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "9c9f10fd77c02f5cffb62f26c8eca2247e7198d96186385cfdfcb9d2cc5a895b";
    readonly origin: "stratis";
}, {
    readonly name: "FlexAlignLeft01";
    readonly sourceName: "flex-align-left01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "560c6d79fa1c7cdbaac460fdaaaa7ea82802a2ef7585b2a416b338b66df6d66b";
    readonly origin: "stratis";
}, {
    readonly name: "FlexAlignRight01";
    readonly sourceName: "flex-align-right01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "a6502ffa1968ff67a840a0984da8cd26d6c864822684e42b7e5880a2f6a6a396";
    readonly origin: "stratis";
}, {
    readonly name: "FlexAlignSpaced01";
    readonly sourceName: "flex-align-spaced01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "4abb2fe3bd0b48e9525d4811384a9707996fc775d282090529fc0059e2335923";
    readonly origin: "stratis";
}, {
    readonly name: "FlexAlignTop01";
    readonly sourceName: "flex-align-top01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "4400cfd8c8147ad6299736b2df5fb9d720271c56275813827613dc521e5dca0d";
    readonly origin: "stratis";
}, {
    readonly name: "FlexColumns";
    readonly sourceName: "flex-columns";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "748f872609a0a18a09cf8d224bf2119295ce91cf639a69a59624e9451e75281e";
    readonly origin: "stratis";
}, {
    readonly name: "FlexRows";
    readonly sourceName: "flex-rows";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "26220d9e4e3225218232a0aacc7b7ed702a9cd785dcf264ac2ee2fb4288a35b6";
    readonly origin: "stratis";
}, {
    readonly name: "Flip01";
    readonly sourceName: "flip01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "47b2ca0b7e2dc20f79030ef6e9e54b7318c00a9623deeef771d915c70c285f24";
    readonly origin: "stratis";
}, {
    readonly name: "Flip02";
    readonly sourceName: "flip02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "12a25e0e8ece4fdd0ebe867d3dc47064613d21b62ad532a52af3d8acb27226e8";
    readonly origin: "stratis";
}, {
    readonly name: "FlipLeft";
    readonly sourceName: "flip-left";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "33810d078cae2a8fb473c097da29ca0ae0014d9520ed0f55fc5266729583a689";
    readonly origin: "stratis";
}, {
    readonly name: "FlipRight";
    readonly sourceName: "flip-right";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "bc8bd40eada666f4d61691ef048c5834abaca202ba21a4fe33c5f57b624d905d";
    readonly origin: "stratis";
}, {
    readonly name: "Folder";
    readonly sourceName: "folder";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "e9c18555996c1e5bf924ba437e38a07629eae169c59ff8b944f0503fe7561162";
    readonly origin: "stratis";
}, {
    readonly name: "FolderCode";
    readonly sourceName: "folder-code";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "d0caea4040de446e680d123c695d46e9b6e79d4fabf1fe35b76ef7b43ecfd8c5";
    readonly origin: "stratis";
}, {
    readonly name: "FolderDown01";
    readonly sourceName: "folder-down01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "c5837681cb1aaca17bef888857d3ad5e278096c6afa3b65aac917797861008d0";
    readonly origin: "stratis";
}, {
    readonly name: "FolderDown02";
    readonly sourceName: "folder-down02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "0d387edce6ef1ce5aa8b8485e68d345f09afd37d64f2ce4186b007ecd0fc6c1f";
    readonly origin: "stratis";
}, {
    readonly name: "FolderMinus01";
    readonly sourceName: "folder-minus01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "09af7c96e5418ff67519e04fa47fa7de46cd53e56afcb69f09478e2be66a2c8e";
    readonly origin: "stratis";
}, {
    readonly name: "FolderMinus01Alt2";
    readonly sourceName: "folder-minus011";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "09ef93d722ba9c02817d32add6a9fe61c4a10c91ded6b37adebe462f0afd5026";
    readonly origin: "stratis";
}, {
    readonly name: "FolderOpen01";
    readonly sourceName: "folder-open01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "f355f9e1bf68005edbadfa3b3086dbad27538080af33e9cf3f07261f8761964c";
    readonly origin: "stratis";
}, {
    readonly name: "FolderOpen02";
    readonly sourceName: "folder-open02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "6fd4b6dd65cbff2aab79e25fbd19b73d930d7f215f1e24e784aae20d185b0d36";
    readonly origin: "stratis";
}, {
    readonly name: "FolderOpen03";
    readonly sourceName: "folder-open03";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "d20fd8b80759649e5f6527f9f969ca53f324c462e4c5cfafd254376deb42eafe";
    readonly origin: "stratis";
}, {
    readonly name: "FolderPlus01";
    readonly sourceName: "folder-plus01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "515520dba688d032ea5d4ad9363ca1bc4f1d09e10711b2b4d2965e3b5d1b713d";
    readonly origin: "stratis";
}, {
    readonly name: "FolderPlus02";
    readonly sourceName: "folder-plus02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "8e2d3033c91f7165cb0d893ecbcde1298585c5b65fb67290372e31cd9e2cbd4d";
    readonly origin: "stratis";
}, {
    readonly name: "FolderSearch01";
    readonly sourceName: "folder-search01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "30e70923a474940d244d47719d19ae2895fa9851f861538e4493dbcba6078eac";
    readonly origin: "stratis";
}, {
    readonly name: "FolderSearch02";
    readonly sourceName: "folder-search02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "bcef8f4d064e647e867d752145af99cc08f9768ed5d6f97eefdaddf7439b86ae";
    readonly origin: "stratis";
}, {
    readonly name: "FolderShield";
    readonly sourceName: "folder-shield";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "f963410ad070e46a9f1c0630393269c2d66c32fb4ec9b83c719cfd83b09497e1";
    readonly origin: "stratis";
}, {
    readonly name: "FolderUp01";
    readonly sourceName: "folder-up01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "d3ace58f824eeabc8b73f599d1247ec8a328daa94a00bfc172a6542594cb227a";
    readonly origin: "stratis";
}, {
    readonly name: "FolderUp02";
    readonly sourceName: "folder-up02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "c0c57f3ff7928ef67b7f73b7444ac88673123a68d7366c0242f2ef887a3d39de";
    readonly origin: "stratis";
}, {
    readonly name: "FolderX01";
    readonly sourceName: "folder-x01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "10e360926168e09c4d93d25dfa59f6868df16641887e7aa1d7f53cb337619ec4";
    readonly origin: "stratis";
}, {
    readonly name: "FolderX02";
    readonly sourceName: "folder-x02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "367135ff561ef44c167253d773b1a3a7a56a04a5287288f6066826b2e6b4d59c";
    readonly origin: "stratis";
}, {
    readonly name: "Gear";
    readonly sourceName: "gear";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "6450ac757ca9cc474970decf1496cf7509f1d9e22665c40d53ba9fe3cc44e20b";
    readonly origin: "stratis";
}, {
    readonly name: "Gift01";
    readonly sourceName: "gift01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "a43dde936706f17a4545f235e605cfa3545aa6d6a118f34d0dad5e1ba53a3f4e";
    readonly origin: "stratis";
}, {
    readonly name: "Gift02";
    readonly sourceName: "gift02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ed59e0acaf11df7d414e443d368067961474e7df2f1534485fff3cae83b00159";
    readonly origin: "stratis";
}, {
    readonly name: "GitBranch01";
    readonly sourceName: "git-branch01";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "334c7ae6c6f03ca9431f556c75bad2431bcfbd6ffcaddb0f6ba9afc6b13afe9e";
    readonly origin: "stratis";
}, {
    readonly name: "GitBranch02";
    readonly sourceName: "git-branch02";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "8cb2f01fd5c9f7ecd355bfbcba1788ff4e74c6f319639d62b9be97b6aea7024f";
    readonly origin: "stratis";
}, {
    readonly name: "GitBranch03";
    readonly sourceName: "git-branch03";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "4511d1243248d7fff71b46d3e4171812b68f1d035a6464b5150cd9df8510cc66";
    readonly origin: "stratis";
}, {
    readonly name: "GitBranch04";
    readonly sourceName: "git-branch04";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "ebace72397cf249c003eba68883ed2d837c8d8db02a16e28bf9b1b2561acae20";
    readonly origin: "stratis";
}, {
    readonly name: "GitBranch05";
    readonly sourceName: "git-branch05";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "2a2638b288e35336e045ab4b4c73d65fb42b22d600a19aa0366c033fe0128414";
    readonly origin: "stratis";
}, {
    readonly name: "GitMerge";
    readonly sourceName: "git-merge";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "a75ac3c29248bbb43856bc465c85ed3dd20d5455e72ef34de4af1ff2469fb3ff";
    readonly origin: "extra";
}, {
    readonly name: "GitPullRequest";
    readonly sourceName: "git-pull-request";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "de0a74d77974662eda5ff79ec384fda49511de1a8b5c068b6d77f8fbb667f7ff";
    readonly origin: "extra";
}, {
    readonly name: "Glasses01";
    readonly sourceName: "glasses01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "6829a40ba2eab70f9904ec2de871737623d538e4ed6b53c0ccfc0bc0fe9aba72";
    readonly origin: "stratis";
}, {
    readonly name: "Glasses01Alt2";
    readonly sourceName: "glasses011";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8a2c1bee5e32b2ef395d50eedc8b7141befde062fc246214ecaa0cbcacfee32a";
    readonly origin: "stratis";
}, {
    readonly name: "Glasses01Alt3";
    readonly sourceName: "glasses012";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "94ac9f320f98af66382e4d5ec6aee4392a23de685f57bf80c336206f8a7f39be";
    readonly origin: "stratis";
}, {
    readonly name: "Glasses02";
    readonly sourceName: "glasses02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8bf393b699bce2a6d302dd669e52ea01f58666826a8972e3cd84a1095f8d116a";
    readonly origin: "stratis";
}, {
    readonly name: "Globe";
    readonly sourceName: "globe";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "87c4e27f8834ce67fb2df1f5a3136ff822b4b0faf1e9accce0e36156911274ac";
    readonly origin: "stratis";
}, {
    readonly name: "Globe01";
    readonly sourceName: "globe01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "52f636651d0c92b8fc957228e1f43c890efdc345a94b514544260678412a0f27";
    readonly origin: "stratis";
}, {
    readonly name: "Globe01Alt2";
    readonly sourceName: "globe011";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "806bd0111ed42034cb9efbeb7c11e3900fcd00f3c5447354d5137f1e63c42da1";
    readonly origin: "stratis";
}, {
    readonly name: "Globe02";
    readonly sourceName: "globe02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "cfc5f2c7511ce4736bd62b244ffafeb153d4d0aa6d7e1446deb776657a352eb6";
    readonly origin: "stratis";
}, {
    readonly name: "Globe02Alt2";
    readonly sourceName: "globe021";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e205a3fa5675118d7e834c3e041948c0826b90a23b1581b3f94da444b6bca790";
    readonly origin: "stratis";
}, {
    readonly name: "Globe03";
    readonly sourceName: "globe03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "fcd797986c0021ac5ae344f674267f55703b3488778deb54f198f450cfba3933";
    readonly origin: "stratis";
}, {
    readonly name: "Globe04";
    readonly sourceName: "globe04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "47b30473b0b687d7e046b7c72670427a5b33d8580bf5eaf5fd30e4cdb1f1ca3f";
    readonly origin: "stratis";
}, {
    readonly name: "Globe05";
    readonly sourceName: "globe05";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ca13eb828e74e35c39cf046367a146689036808fe1e328758a05213d2d13d302";
    readonly origin: "stratis";
}, {
    readonly name: "GraduationCap01";
    readonly sourceName: "graduation-cap01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "85e851c083ff61319f9290cef0d5c6f452a98ca472da22999f0b85330a8c00ba";
    readonly origin: "stratis";
}, {
    readonly name: "GraduationCap02";
    readonly sourceName: "graduation-cap02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d2e249b74f2344b027b8a26dda567c8def5cc56895d54d5f7c48b60637688c51";
    readonly origin: "stratis";
}, {
    readonly name: "Grid01";
    readonly sourceName: "grid01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "8f7e184c27ec8e53ca35aecf34ebd3297ad807aec2bc406bb92f0cc66f93ffb9";
    readonly origin: "stratis";
}, {
    readonly name: "Grid02";
    readonly sourceName: "grid02";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "59b29da9fd15e03686709561b11f1a8a94815f1d5822e173ecd05909411076c1";
    readonly origin: "stratis";
}, {
    readonly name: "Grid03";
    readonly sourceName: "grid03";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "6c5a05c2fa5c3276a7e3027377e1346b0cf23bc6e850e396d5e3d5eec84d9c75";
    readonly origin: "stratis";
}, {
    readonly name: "Grid04Filled";
    readonly sourceName: "grid04-filled";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "0f672861ff5033819f9059b689cf22ea7b0cb5780e395796dc9631bea50a5d37";
    readonly origin: "stratis";
}, {
    readonly name: "Hash01";
    readonly sourceName: "hash01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "c145d23dce4c9f0451daab2545d104746a263e59a3afda394019f8b850094e25";
    readonly origin: "stratis";
}, {
    readonly name: "Hash02";
    readonly sourceName: "hash02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "2f08ce9321d173f93b9322f06432d0848ad39509b11aa4166892832caf196ce6";
    readonly origin: "stratis";
}, {
    readonly name: "Header01";
    readonly sourceName: "header01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "af99621d5005d5aeb26922b3e6fecb6ae4d11d4601c07f6a03e84cf840efb615";
    readonly origin: "stratis";
}, {
    readonly name: "Header02";
    readonly sourceName: "header02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d4d4255085edb8aeda183dc9376ed28605d28238f24147edec38c8d7f30858f3";
    readonly origin: "stratis";
}, {
    readonly name: "Headphones";
    readonly sourceName: "headphones";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "98e08c3d60531a4ddb13802300568758c9b34b5c6ab19d6f0d1be3e73630390e";
    readonly origin: "stratis";
}, {
    readonly name: "Heart";
    readonly sourceName: "heart";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "832fef46bf2d2f7a558dca2e8ea39fac3a91496420bc06a14c8ef6ad4c1bb940";
    readonly origin: "stratis";
}, {
    readonly name: "Help";
    readonly sourceName: "help";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "d41bc577c8de1540378afd034cab17fe26cab0c5f6c0892c151555193a59b95d";
    readonly origin: "stratis";
}, {
    readonly name: "HelpCircleContained";
    readonly sourceName: "help-circle-contained";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "4b91976c23f19965b626ad733b13f0ffd4f56eaa0624cc3f42dfae34d47c4085";
    readonly origin: "stratis";
}, {
    readonly name: "HelpSquareContained";
    readonly sourceName: "help-square-contained";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "2571d43e89c78ab13611c0c868e45f91c65f4e27e737b5fa82a95983da6a3b90";
    readonly origin: "stratis";
}, {
    readonly name: "Hexagon";
    readonly sourceName: "hexagon";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ed7c96f445dea5ae11a6cc2135068734d2ea23dc7127ac1895eeab76cb3a45c7";
    readonly origin: "stratis";
}, {
    readonly name: "Home01";
    readonly sourceName: "home01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e24eaac0ab8409388ba1cf4615be4fc594381b95668f6bda704cdee2c44d71a9";
    readonly origin: "stratis";
}, {
    readonly name: "Home02";
    readonly sourceName: "home02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "2f8cf752b6cb19ca37f30e7b3f86599422db84f88672f8d5060ea767d76c3c65";
    readonly origin: "stratis";
}, {
    readonly name: "Home03";
    readonly sourceName: "home03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "dbb690ba5580b7cc2ad5602fdb650e6b1458da89be7657c1f0971cfb0c27c4fe";
    readonly origin: "stratis";
}, {
    readonly name: "Home04";
    readonly sourceName: "home04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "74d9fe5be27917cd5a2ef816d4ac5164b6e3d32786bfc71c07b5381257c70204";
    readonly origin: "stratis";
}, {
    readonly name: "Home05";
    readonly sourceName: "home05";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d8725f04a231c096d417deb9a59794e2293b41af0a4598a7326b4d7bcb52b936";
    readonly origin: "stratis";
}, {
    readonly name: "HorizontalChart01";
    readonly sourceName: "horizontal-chart01";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "735672fe5664579b707df652fc86a23cceed233f374df1e8d9d7c75c2262d8ef";
    readonly origin: "stratis";
}, {
    readonly name: "HorizontalChart02";
    readonly sourceName: "horizontal-chart02";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "635abe9c8f8db067a0d1e9490b50e4d126f988585a90639c5435ad5a3b5972a1";
    readonly origin: "stratis";
}, {
    readonly name: "HorizontalChart03";
    readonly sourceName: "horizontal-chart03";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "f2fd311a8fa5a76baf0a973a4d2685e26718f8dd7962d2bdf70c901b8c7dbf62";
    readonly origin: "stratis";
}, {
    readonly name: "Hourglass01";
    readonly sourceName: "hourglass01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e4ceaf9c23eed1adf37428236314c6bd9a0794d57dfec96ed373cd8a9bbccb3f";
    readonly origin: "stratis";
}, {
    readonly name: "Hourglass02";
    readonly sourceName: "hourglass02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "51c2ce032519de68a865d41e293beaeda846e3a0dc19957e0b8762e11accc428";
    readonly origin: "stratis";
}, {
    readonly name: "Hourglass03";
    readonly sourceName: "hourglass03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "1676f6f4794e46ee588d208c22dbc1d7baec9f42b45fb97c3e7bec0ec3a1a076";
    readonly origin: "stratis";
}, {
    readonly name: "IconGlyph";
    readonly sourceName: "icon";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "7c0f557ac9e70602c11193120825423bf1e66037c9ae7be88e4ee3203906887b";
    readonly origin: "stratis";
}, {
    readonly name: "Image";
    readonly sourceName: "image";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "baf47cde5e4fc51659b67627545be44cbacbc3dcda9cdf5ab47c52efc437c0f4";
    readonly origin: "stratis";
}, {
    readonly name: "Image01";
    readonly sourceName: "image01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "32cd89341032f9e97a69997d9fd018f5513b2a5969bedb6c43fffb990b64f537";
    readonly origin: "stratis";
}, {
    readonly name: "Image02";
    readonly sourceName: "image02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "56c004464145e33816c681f854eafd3c3212ccb79a2e70b4b36b80d161b3c871";
    readonly origin: "stratis";
}, {
    readonly name: "Image03";
    readonly sourceName: "image03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "7b560a06a4793906cbacd36f6e926e34c22497b746964cb969ecfd6020e891db";
    readonly origin: "stratis";
}, {
    readonly name: "Image04";
    readonly sourceName: "image04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "11ece35b7cc11fa5e80d8103dd57e4b84415524a29414c87106ef145762634bf";
    readonly origin: "stratis";
}, {
    readonly name: "ImageAdd";
    readonly sourceName: "image-add";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "00672dcfe59716ab27d00a94f614fb5b116321ff75cfd19bda4c9d25714182cc";
    readonly origin: "stratis";
}, {
    readonly name: "ImageAvatar";
    readonly sourceName: "image-avatar";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f4ebf242830fddf19501c0f9dcb45fbcd3b0fe5e16e65e1e929f627b79a38a28";
    readonly origin: "stratis";
}, {
    readonly name: "ImageCheck";
    readonly sourceName: "image-check";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f0fb6e34a8d7df0694fe20a157e1af3e53396690b41af3866a2ab5804f1575a8";
    readonly origin: "stratis";
}, {
    readonly name: "ImageDown";
    readonly sourceName: "image-down";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "80b3b1d056f2868cd779ec397d5ae51204bb9262c6e1947eae1eb6497fbee923";
    readonly origin: "stratis";
}, {
    readonly name: "ImageFocus";
    readonly sourceName: "image-focus";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ae19fea4d8ad312c93fd2803a644864b89e567668006afdcb54d297c8b44c3eb";
    readonly origin: "stratis";
}, {
    readonly name: "ImageIndentLeft";
    readonly sourceName: "image-indent-left";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "01e9411bacbb039baf7bd4fb19439a8e4725357041d951aa0d7e6c31bf9bf1a9";
    readonly origin: "stratis";
}, {
    readonly name: "ImageIndentRight";
    readonly sourceName: "image-indent-right";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "86d85dfe81ba6edf09ee0febe2b151f0bde9d7243c09d8e2f977eeab203adc09";
    readonly origin: "stratis";
}, {
    readonly name: "ImageMinus";
    readonly sourceName: "image-minus";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "b86cdcfa37afe0563b081688ca7944a121a78633dd46ef4fd99f95f479dc7424";
    readonly origin: "stratis";
}, {
    readonly name: "ImageNoBorders";
    readonly sourceName: "image-no-borders";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "a4d47531b5bd331a352f679381b3387d56e3413e2dbd7ba9f49c3bc9d86587d4";
    readonly origin: "stratis";
}, {
    readonly name: "ImageQuestion";
    readonly sourceName: "image-question";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "2ed387c6dc03349df095a2c899400775231f349197e34e48180245237aad6812";
    readonly origin: "stratis";
}, {
    readonly name: "ImageUp";
    readonly sourceName: "image-up";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8bdd36c2d38f40d3caeec11b8a00b9e7473ece21f3a0521a0ee2c0de5eccb458";
    readonly origin: "stratis";
}, {
    readonly name: "ImageX";
    readonly sourceName: "image-x";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "1ff16a432beb7483e91a82446682106576db52f52b25ae537ac35552c51f769e";
    readonly origin: "stratis";
}, {
    readonly name: "Inbox01";
    readonly sourceName: "inbox01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d31cd16041e22ac132c7deae120d1eca3e821176b9cea9ebac77640565539497";
    readonly origin: "stratis";
}, {
    readonly name: "Inbox02";
    readonly sourceName: "inbox02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "4e4b7cf2a9d2962ef74a9ce81f2d2ff373f518017611e3da968abe561ab4e2d7";
    readonly origin: "stratis";
}, {
    readonly name: "IndentDecrease";
    readonly sourceName: "indent-decrease";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "82af5463aa338bda7d52a098c70914a4717aa31ed9875bc1b06725a563951c2f";
    readonly origin: "stratis";
}, {
    readonly name: "IndentIncrease";
    readonly sourceName: "indent-increase";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "7a708dd962345c4e7bf4f1b3e9bc1a1f5e9c9fba10e5ba9fbd1cf64a67aeb9db";
    readonly origin: "stratis";
}, {
    readonly name: "IndentLeft";
    readonly sourceName: "indent-left";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "01003c506a029be6d72ba627b3743060db65191351ae5530f1a0b15a8e62b5de";
    readonly origin: "stratis";
}, {
    readonly name: "IndentRight";
    readonly sourceName: "indent-right";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "0e3bee92ce6140e2e63880c6f64cb606a0eec688f06b7fc8b0ddd0e23eb5dcb7";
    readonly origin: "stratis";
}, {
    readonly name: "InformationCircleContained";
    readonly sourceName: "information-circle-contained";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "095e9b896a2428c33a9d65c0b02c60e103ec1ffcee6674be90c502bc4c27a46c";
    readonly origin: "stratis";
}, {
    readonly name: "InfoSquare01Contained";
    readonly sourceName: "info-square01-contained";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "42a9e152fcbe02cd777987ef93b19655bbbbd46348ed090c31104e6859005afb";
    readonly origin: "stratis";
}, {
    readonly name: "InfoSquare02ContainedFilled";
    readonly sourceName: "info-square02-contained-filled";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "a65c882d3bc0d3be1400dc7bf28082ffb5f505fbd39678982904603dd3bfc190";
    readonly origin: "stratis";
}, {
    readonly name: "Intersect";
    readonly sourceName: "intersect";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9cb6c7d91b60161219117ba3334877ef72fa8167effc5eaa2e2cc560d92fb353";
    readonly origin: "stratis";
}, {
    readonly name: "Iphone02";
    readonly sourceName: "iphone02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "27242773dde8524c8f9316271fbaab4d0944749a0347e66d61d93e10cff91960";
    readonly origin: "stratis";
}, {
    readonly name: "IssueOpen";
    readonly sourceName: "issue-open";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "50310d3709c46f80b7ba5bdebade4684ad072a4957c1e6aacc21c06b31d69593";
    readonly origin: "extra";
}, {
    readonly name: "Italics01";
    readonly sourceName: "italics01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d79138feac4155a666e633496a73ff5b108090408dffc58eadf22dcbe3302f2a";
    readonly origin: "stratis";
}, {
    readonly name: "Italics02";
    readonly sourceName: "italics02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ee806229ead6a66aa11c61927450bbc2eac103c9550d53c91d338c17fe5e9de4";
    readonly origin: "stratis";
}, {
    readonly name: "Key01";
    readonly sourceName: "key01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "1457750131c56598c6a29b96e324be81d1be7e8d46166bb55950793c073f5d01";
    readonly origin: "stratis";
}, {
    readonly name: "Key02";
    readonly sourceName: "key02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "56933cdccb5aa8e75d768cfbbee1e74257bcac899c84326ddcb50a2600646b80";
    readonly origin: "stratis";
}, {
    readonly name: "Keyboard";
    readonly sourceName: "keyboard";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "bf20abff0d5fc54854851f949be2ca456763fce873c13d5ae0eb744abf7e14f7";
    readonly origin: "stratis";
}, {
    readonly name: "Laptop01";
    readonly sourceName: "laptop01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "2b5d770717791f8db09b3322415ca8c9669b5d72e98f109d71b588ff69b9bef2";
    readonly origin: "stratis";
}, {
    readonly name: "Laptop02";
    readonly sourceName: "laptop02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "673e3139f0eb97c9b1934d1b384e1b12e5d083252dbb6d537edbfaab911957da";
    readonly origin: "stratis";
}, {
    readonly name: "Layers01";
    readonly sourceName: "layers01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f9c0c4c1b29836a6d07ef3ffaa66bb357a2edd17b0f0b9db3d9c65eb0ace486f";
    readonly origin: "stratis";
}, {
    readonly name: "Layers02";
    readonly sourceName: "layers02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "3fe35e3bbd2a6b81f32832914cf5206ee2bcb28095a6b2747f7a0b1b25c12e80";
    readonly origin: "stratis";
}, {
    readonly name: "Layers03";
    readonly sourceName: "layers03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "a6e1cea40369e6777274d25ccf81e508f57917f7d103008b96f38fdc2c7be7d2";
    readonly origin: "stratis";
}, {
    readonly name: "Layers04";
    readonly sourceName: "layers04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "01c26f8d297951bcbd70d198fa551bcfc42d393cb27cff3c0f2910f45dee60e0";
    readonly origin: "stratis";
}, {
    readonly name: "Layers05";
    readonly sourceName: "layers05";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ac84c85c6b5a753b11a2d4cbccd8aa07498f37b6b2eac3aa2cc200cab6aaecbd";
    readonly origin: "stratis";
}, {
    readonly name: "Layout01";
    readonly sourceName: "layout01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "0931ed4c7c711e23ad145292ce910876895e22d41c03f4a55ae1397208cb3616";
    readonly origin: "stratis";
}, {
    readonly name: "Layout02";
    readonly sourceName: "layout02";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "256661dafe983788b4d2992dc5616aa7656d9eacedea7823e699a288807b2a10";
    readonly origin: "stratis";
}, {
    readonly name: "Layout03";
    readonly sourceName: "layout03";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "56ffc817cb97cea485b51d1e949f274746e88ed9698b8ef9dae7807e2cf2b540";
    readonly origin: "stratis";
}, {
    readonly name: "Layout04";
    readonly sourceName: "layout04";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "20e0be1fb7fe791ea6193bc88bd0539366ab0d085a997a389256243a44013529";
    readonly origin: "stratis";
}, {
    readonly name: "LayoutBottom";
    readonly sourceName: "layout-bottom";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "3ff9676580d3596254e54a25d6a13709bc6066b13ea6336601a22f8e59575afb";
    readonly origin: "stratis";
}, {
    readonly name: "LayoutGrid01";
    readonly sourceName: "layout-grid01";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "7ab5a44e3a35e2fc03715973a9768c881a55e2703cac5ddda0030efd2911bc4a";
    readonly origin: "stratis";
}, {
    readonly name: "LayoutLeft";
    readonly sourceName: "layout-left";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "f4594a9af96ba46c7939b05ccf9803d7dc15f769bf9e4189564722c139437354";
    readonly origin: "stratis";
}, {
    readonly name: "LayoutRight";
    readonly sourceName: "layout-right";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "9105766dabcb09a5127ea4fe1665449ffc6c9a08e2a92bd603a0b2fd9e6a70e6";
    readonly origin: "stratis";
}, {
    readonly name: "LayoutScale";
    readonly sourceName: "layout-scale";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "2cb849f766dbd204b42610913c0ac8375ad73d250337311804d9d14d01944c11";
    readonly origin: "stratis";
}, {
    readonly name: "LayoutTop";
    readonly sourceName: "layout-top";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "17f62efc24d0c70964b5778d1470df4a28291ee6952e3dc75b309c27cb13e008";
    readonly origin: "stratis";
}, {
    readonly name: "LetterSpacing01";
    readonly sourceName: "letter-spacing01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "2cc1a04ce8621d1fe64f21b16d9face0e9f1bb42cba540e9b82192d35958e2f2";
    readonly origin: "stratis";
}, {
    readonly name: "LetterSpacing02";
    readonly sourceName: "letter-spacing02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "365f941fe28418981c642c1f336b2f26433100f2f1d8b51e8c58b958c7aac44c";
    readonly origin: "stratis";
}, {
    readonly name: "LetterSpacing03";
    readonly sourceName: "letter-spacing03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "3ab89c4d6040c9452f191773084ea69a711445ec9ae716be0676e8024abac6be";
    readonly origin: "stratis";
}, {
    readonly name: "Lightbulb01";
    readonly sourceName: "lightbulb01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "77c19af6bb6426abea65d4e28e31945861353edf8c84754822341b63a565235c";
    readonly origin: "stratis";
}, {
    readonly name: "Lightbulb02";
    readonly sourceName: "lightbulb02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e6f7f68d1f7335b4b1f73300a086654942b5e9af110e5ca51a5703ba5c984450";
    readonly origin: "stratis";
}, {
    readonly name: "Lightbulb03";
    readonly sourceName: "lightbulb03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e5011d9a1e5fce549f839b268662d93a8c8cdc243f4705ae4066b5ece8ea92cf";
    readonly origin: "stratis";
}, {
    readonly name: "Lightning01";
    readonly sourceName: "lightning01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d8b1dfb170f1d84f958cd4da9a2d6eb3f67fc89966807cb8812e2de4ff15a408";
    readonly origin: "stratis";
}, {
    readonly name: "Lightning02";
    readonly sourceName: "lightning02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "c076720e5b426aab76d4f8bbaae494f7459d75e2fc8c1da2131bab91bf761720";
    readonly origin: "stratis";
}, {
    readonly name: "LightningCircleContained";
    readonly sourceName: "lightning-circle-contained";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "3c04dd23ab936dd8ea199794f5340e9c08ce60e0ea0a95cfb1f02bbda494446e";
    readonly origin: "stratis";
}, {
    readonly name: "LightningFilled";
    readonly sourceName: "lightning-filled";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "563ece067291e145bb5c71b476b909207f7536815df1f2135611736216d2de8c";
    readonly origin: "stratis";
}, {
    readonly name: "LightningSquareContained";
    readonly sourceName: "lightning-square-contained";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d96ac54b273aa9a9f9c64788945ec54e44af34bc41226cc11e5e68d78cf5d9ed";
    readonly origin: "stratis";
}, {
    readonly name: "LineChartDown01";
    readonly sourceName: "line-chart-down01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "75d49964d519b8f5c1891a0deb7d9e01aa93360350589364d102e33af14a55d9";
    readonly origin: "stratis";
}, {
    readonly name: "LineChartDown02";
    readonly sourceName: "line-chart-down02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d85253c857b4e2eaf6f7cbbb0ae777bffb9e66b899cf8e0b9d529c1af628a902";
    readonly origin: "stratis";
}, {
    readonly name: "LineChartUp01";
    readonly sourceName: "line-chart-up01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "452a0499a91b25967b0b83e5fa8458d5cc5661c16ec7187fed7327f0ca9aea27";
    readonly origin: "stratis";
}, {
    readonly name: "LineChartUp02";
    readonly sourceName: "line-chart-up02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "379b7a9e9bde2e988ac98a933c258b770e7ba9197a9b58dbe86c5336c606488b";
    readonly origin: "stratis";
}, {
    readonly name: "LineHeight";
    readonly sourceName: "line-height";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "072f3cbcca97aa92fe5371318f4f7514ba0ad6174247ddd335092c7c428917c9";
    readonly origin: "stratis";
}, {
    readonly name: "Link";
    readonly sourceName: "link";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "55db1339dc9ca723d134ca9e9fd863764c17b02961ac11aac29ffe2267ecbbe2";
    readonly origin: "stratis";
}, {
    readonly name: "LinkAngled";
    readonly sourceName: "link-angled";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "3fd5ba1d3c07393f31695b57d9dca718716fa737224811c58f325f78b9757f2a";
    readonly origin: "stratis";
}, {
    readonly name: "LinkBroken";
    readonly sourceName: "link-broken";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "3c818ec59d0b415f627ed76fc51a987fa7040f4c0f016b3941ff86fec5087c82";
    readonly origin: "stratis";
}, {
    readonly name: "LinkExternal";
    readonly sourceName: "link-external";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "2a46bb07cc4ddda36709aaa447d6f297fe5ee351178cec489b5adcae18cf986d";
    readonly origin: "stratis";
}, {
    readonly name: "List";
    readonly sourceName: "list";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "df01da6683425587e6bbea0d8128ee0626c5ee5a96c671b588f544e4633688a0";
    readonly origin: "stratis";
}, {
    readonly name: "ListAlt2";
    readonly sourceName: "list1";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "0b97e3678fb9241922e1250e9e1ee283934bdee01bf3ff4ba61b4c8908f9340d";
    readonly origin: "stratis";
}, {
    readonly name: "ListNumbers";
    readonly sourceName: "list-numbers";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9a068bec776b860957ce0c884c7b51325a2490b8c8b4652fa6f30965c80b9b92";
    readonly origin: "stratis";
}, {
    readonly name: "Loader01";
    readonly sourceName: "loader01";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "e705a40ac9e18cfbd3d0b74d848366500bd2d2631a1584f4d2a49b8d5b3bc22b";
    readonly origin: "stratis";
}, {
    readonly name: "Loader02";
    readonly sourceName: "loader02";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "e341667bc78dbba12a6a586d3fda9e382703a54d7fffe1119ea833768fd5159a";
    readonly origin: "stratis";
}, {
    readonly name: "Lock01";
    readonly sourceName: "lock01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9cfc45c03c0d173ab3544b4361e0857b5b35fce36ebbf08554e00bcaa29064a6";
    readonly origin: "stratis";
}, {
    readonly name: "Lock02";
    readonly sourceName: "lock02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "09974f84abdb83a1449a672ee4499b7b54fb3db0b65ad28ae9abf201b2a39e0f";
    readonly origin: "stratis";
}, {
    readonly name: "Lock03";
    readonly sourceName: "lock03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "fcc0cc0ba2aa0671a79fafe84c11d8a3aa0a465d042fabfcc2b534eef24ceb17";
    readonly origin: "stratis";
}, {
    readonly name: "Lock04";
    readonly sourceName: "lock04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "18483b25f706f6bf09ed92e118d2e9c72296d2caa8dda8f00d0d68d9d5a74295";
    readonly origin: "stratis";
}, {
    readonly name: "LockOpen01";
    readonly sourceName: "lock-open01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e0fd46456664f76bc6f024b629738458d707bc9888049152d853c70a12bce4de";
    readonly origin: "stratis";
}, {
    readonly name: "LockOpen02";
    readonly sourceName: "lock-open02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "75aa85e61b963d32c39ffd1a5ace2c8d06a46ce9b37094b37b4ed26d7f148b3a";
    readonly origin: "stratis";
}, {
    readonly name: "LockOpen03";
    readonly sourceName: "lock-open03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "5e5ea68445cb8156b8d7ad258ed965738867e7f2bedc0d7a278357116082ed86";
    readonly origin: "stratis";
}, {
    readonly name: "LockOpen04";
    readonly sourceName: "lock-open04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9593fdbb00df963bce22d6567858325092167bbd68c3f12f7c9439d808abdeb5";
    readonly origin: "stratis";
}, {
    readonly name: "Logout01";
    readonly sourceName: "logout01";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "bfa31b4a4d13e0f3ccc654204713497921d4c847284ed81c9da091358dbef866";
    readonly origin: "stratis";
}, {
    readonly name: "Logout02";
    readonly sourceName: "logout02";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "6c19b37a7bdba7b490fc588a1f41cba8a4b2a2cd73df5c32744d0d81cb1c3230";
    readonly origin: "stratis";
}, {
    readonly name: "Logout03";
    readonly sourceName: "logout03";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "31b154ce1b22fba485be2b8af23766232386fa052a80d9df47ec32ef76fdbd72";
    readonly origin: "stratis";
}, {
    readonly name: "Logout04";
    readonly sourceName: "logout04";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "3c303602c907b45ae2a5270b77ed1c096e846a7ffdb33901429a474344be338f";
    readonly origin: "stratis";
}, {
    readonly name: "Luggage01";
    readonly sourceName: "luggage01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "2e88c8083c5699358037fc7c8c979c6d558bb17216d32b73316796181412b6e3";
    readonly origin: "stratis";
}, {
    readonly name: "Luggage02";
    readonly sourceName: "luggage02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "01f00e41e4c55cf5ebcf6fd24efc886fdef1aa2ba6a69e410ee743445ac4082f";
    readonly origin: "stratis";
}, {
    readonly name: "Luggage03";
    readonly sourceName: "luggage03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "cd84896a364cf7e70c8b8afa860d3a93ef030bfa0b38195f8eae98239ec04b95";
    readonly origin: "stratis";
}, {
    readonly name: "Luggage04";
    readonly sourceName: "luggage04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "2ef0b6203cfa6668d150379271238899250a58cba5fcb8dd4b27671722cf6aa5";
    readonly origin: "stratis";
}, {
    readonly name: "Mail01";
    readonly sourceName: "mail01";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "c8894f3591e4eb21fad446d66775419ce31b7c6c388f91826c22b4ebc51f0e57";
    readonly origin: "stratis";
}, {
    readonly name: "Mail02";
    readonly sourceName: "mail02";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "67f8d1d119195de66c02cdb5b73153d602abedeebd9438e75b9d1cb324137a7d";
    readonly origin: "stratis";
}, {
    readonly name: "Mail03";
    readonly sourceName: "mail03";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "cb5911ce96aa5dbe0e95b3eaa693a21c58bd3ab145879fe9dee96a1f0328b068";
    readonly origin: "stratis";
}, {
    readonly name: "Mail04";
    readonly sourceName: "mail04";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "723313c966b43bdce1bdb816c77ce64ad741d493ded1f52dec70bbda49fbb63a";
    readonly origin: "stratis";
}, {
    readonly name: "Mail05";
    readonly sourceName: "mail05";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "c4c1e23ff6b21ae5098ce4a63169bdd0530eeb8c702d926ecccd110ba17df283";
    readonly origin: "stratis";
}, {
    readonly name: "Map01";
    readonly sourceName: "map01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "89064a5fbd7ef385f4b49ce3b46eae4f5f3857d1e911ee47d5fa55a845f5a65a";
    readonly origin: "stratis";
}, {
    readonly name: "Map01Alt2";
    readonly sourceName: "map011";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "4751c51359a82152362ee09829d255cfc3940e2212cfdadf2e0d3f5d03e41214";
    readonly origin: "stratis";
}, {
    readonly name: "Map02";
    readonly sourceName: "map02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "2f5f1dcf982fb7d036c9adfe929f62e899f2528c62f07b871923ff1840390df2";
    readonly origin: "stratis";
}, {
    readonly name: "Map03";
    readonly sourceName: "map03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "03e96036e78181ba69d0663bd8062c72e8ef4a5fe68be19f151b83c5fda9f948";
    readonly origin: "stratis";
}, {
    readonly name: "Map04";
    readonly sourceName: "map04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "c591e9a70357a67f0c58c01bbf0bc2eeed0b9a25ccd91ae0ff8f9b954e6721d0";
    readonly origin: "stratis";
}, {
    readonly name: "Marker01";
    readonly sourceName: "marker01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "b625143e071a2482019a9f03ae2bb98a2a518feb6bb60fcb8e9a5422ec25552e";
    readonly origin: "stratis";
}, {
    readonly name: "Marker02";
    readonly sourceName: "marker02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "30c5a0912fa3c7cdfcb099578813b2ee7c2d3f92f4de2d4c9222de480f59ffd0";
    readonly origin: "stratis";
}, {
    readonly name: "Marker03";
    readonly sourceName: "marker03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "83534eb1e7ccd6a77f8f0b27ff183d5ec414eb0acffbd06369966e7502019335";
    readonly origin: "stratis";
}, {
    readonly name: "Marker04";
    readonly sourceName: "marker04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "b02d28118388b35437ff40922edf96b27bfd4d44510dc98eeb62be6a78edb623";
    readonly origin: "stratis";
}, {
    readonly name: "Marker05";
    readonly sourceName: "marker05";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "4ffbc070aa3257ac7e1d27c90fb64750613ef8867e5bb23f6e77239ffc67c08e";
    readonly origin: "stratis";
}, {
    readonly name: "Marker06";
    readonly sourceName: "marker06";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "4d3fe7ba88821e4fe2855b54f24a644f75b29f93a882183940c7bf3144eab9a7";
    readonly origin: "stratis";
}, {
    readonly name: "Maximise01";
    readonly sourceName: "maximise01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8ae6fad8497e9d5ed069e96cc5133c17b98318f40e431cd307e3ae68b473be21";
    readonly origin: "stratis";
}, {
    readonly name: "Maximise02";
    readonly sourceName: "maximise02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8953ec2909f3035e394aa8b50d5b44618412e41989ce0857cf6dc788664393a0";
    readonly origin: "stratis";
}, {
    readonly name: "MediaStrip01";
    readonly sourceName: "media-strip01";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "83cce5ecbd1b3306a5c66404d40b29941e9df73821d54d9593f6be9be603ab1f";
    readonly origin: "stratis";
}, {
    readonly name: "MediaStrip02";
    readonly sourceName: "media-strip02";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "2cce38c9f0f3efc084f56964fe9dac4206290365f1d661f92a7582ae4ea0f060";
    readonly origin: "stratis";
}, {
    readonly name: "Menu01";
    readonly sourceName: "menu01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "939196cdee87446d7e7d7f91c46c7ef9a6aeb8dbfeea323927e61e88e12d997a";
    readonly origin: "stratis";
}, {
    readonly name: "Menu02";
    readonly sourceName: "menu02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "108f326c71b0ed8f0b0316b5f61349fe9951c79e728bd759e720220005e7ec95";
    readonly origin: "stratis";
}, {
    readonly name: "Menu03";
    readonly sourceName: "menu03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "42a7bdf674e5daab19efed4728ec074aa8d19279a1fe8cb495d851568e80e937";
    readonly origin: "stratis";
}, {
    readonly name: "Menu04";
    readonly sourceName: "menu04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "fc714378220f1c6f52547b5b844f3f37b8beb46107236272174f637cbb597826";
    readonly origin: "stratis";
}, {
    readonly name: "Menu05";
    readonly sourceName: "menu05";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ee57c93ee234e3ae72caa74a443097e42ccd58aa3132729621a67f7a5004c26e";
    readonly origin: "stratis";
}, {
    readonly name: "MessageAlertCircle";
    readonly sourceName: "message-alert-circle";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "95179d5616567d25d0316675a55692e95072809a683228fb0fbdbc9d68019a0b";
    readonly origin: "stratis";
}, {
    readonly name: "MessageAlertPlus";
    readonly sourceName: "message-alert-plus";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "61b424c392739796cea11866773c99527343e43f613624d74b5470236c47a91e";
    readonly origin: "stratis";
}, {
    readonly name: "MessageChat01";
    readonly sourceName: "message-chat01";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "d908ba2e374dd82c558fb574792b36cc03e7e530670025b49fd0e9c8acbbffee";
    readonly origin: "stratis";
}, {
    readonly name: "MessageChat01Alt2";
    readonly sourceName: "message-chat011";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "6519dc5ab1f8ae13f3cfc3136582edc973b57e6336ddc133cd6f0a78aacadac7";
    readonly origin: "stratis";
}, {
    readonly name: "MessageCircle";
    readonly sourceName: "message-circle";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "98734b028f7eb426f9a47742b9b53b77a3f71dcf3ce969d49361efd1c95403cf";
    readonly origin: "stratis";
}, {
    readonly name: "MessageNotifyCircle";
    readonly sourceName: "message-notify-circle";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "172124ad7d6251bd156783b28f733bdc2e2c99f8bae4bc0043d3ae3068002331";
    readonly origin: "stratis";
}, {
    readonly name: "MessageNotifySquare";
    readonly sourceName: "message-notify-square";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "f34cac269daaf4a771f9bf6a5660c703386594cb8b2446d3fd157a6779f0344f";
    readonly origin: "stratis";
}, {
    readonly name: "MessageSquare";
    readonly sourceName: "message-square";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "cc45236abeac268f89c61dfa07c82a4be194a306e6a10a077070ceea90b8fc12";
    readonly origin: "stratis";
}, {
    readonly name: "MessageSquareAlert";
    readonly sourceName: "message-square-alert";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "3362fe8b3753053e71b8200a0a929579838bff6671841b1dec4b01a926549650";
    readonly origin: "stratis";
}, {
    readonly name: "MessageSquareInformation";
    readonly sourceName: "message-square-information";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "b1f2669b119abe67b6b928adefd07e1745f1b1153526c511cca4dc728ac625af";
    readonly origin: "stratis";
}, {
    readonly name: "MessageSquarePlus";
    readonly sourceName: "message-square-plus";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "00c7f1930b215edd8baa141db7c79fe20eff1a51a6bbe7a657c6d8c8ef50d9ac";
    readonly origin: "stratis";
}, {
    readonly name: "MessageSquarePlusAlt2";
    readonly sourceName: "message-square-plus1";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "9ea9a10670d5d61be568f9ccd5c1291055dd59829353deb27c2321901706899d";
    readonly origin: "stratis";
}, {
    readonly name: "MessageSquareTyping";
    readonly sourceName: "message-square-typing";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "ec4b284263265e09c1467a8b003860a43802dcb9cea19db37d20f4983fe7388b";
    readonly origin: "stratis";
}, {
    readonly name: "MessageSquareX";
    readonly sourceName: "message-square-x";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "3687d143913212e5fdd5967dc461bc45da17cf9065b76011e19facc3ac1fb41d";
    readonly origin: "stratis";
}, {
    readonly name: "MessageText01";
    readonly sourceName: "message-text01";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "3d151f81b9b66170898602e340e14a8047e1499b0844fb716a72564b6a552bba";
    readonly origin: "stratis";
}, {
    readonly name: "MessageText02";
    readonly sourceName: "message-text02";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "e19cdba46eb52d394a924dda00ec98a3edb5f94f8fd5fc3cf54fd44c1d192220";
    readonly origin: "stratis";
}, {
    readonly name: "MessageTyping";
    readonly sourceName: "message-typing";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "1ea31daf20e8bbdce69ca113fd635032eea64628c0045af918b2ad1892c3190c";
    readonly origin: "stratis";
}, {
    readonly name: "MessageX";
    readonly sourceName: "message-x";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "8cc435bea069f7a54296201c93da3c7761a78e56d2fac79d0ae02f1935998cc1";
    readonly origin: "stratis";
}, {
    readonly name: "Microphone01";
    readonly sourceName: "microphone01";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "f7d119a812379207fcdff70e85a82defcecdbb71ae2cf16f872da6afe117afa2";
    readonly origin: "stratis";
}, {
    readonly name: "Microphone02";
    readonly sourceName: "microphone02";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "5c1239d7716ede16891a1c4f93bd40c11b1f923a2c777b9c21f93961eddae0de";
    readonly origin: "stratis";
}, {
    readonly name: "MicrophoneOff01";
    readonly sourceName: "microphone-off01";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "db99f081ad60e7300473b8823eac0864b60f699ed41272cd8eb623bbb5ca7245";
    readonly origin: "stratis";
}, {
    readonly name: "MicrophoneOff02";
    readonly sourceName: "microphone-off02";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "51dc43a5c9ae008cb53f2ce1bbf9ee6c04d57fa2ee964a5371b210fe23fc0b0d";
    readonly origin: "stratis";
}, {
    readonly name: "Minimise01";
    readonly sourceName: "minimise01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8d4fed7193c64f2a8934bbab5ea7035a929417f34a3c66c65c55b0f2239e5696";
    readonly origin: "stratis";
}, {
    readonly name: "Minimise02";
    readonly sourceName: "minimise02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ad7f36f8b1a7558f37be063470c7e01723c80bb5e40fa6e60df1506535e0afab";
    readonly origin: "stratis";
}, {
    readonly name: "MinusCircleContained";
    readonly sourceName: "minus-circle-contained";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "451a9d63e3b68f9c4a2e8f87228026ce482b380692ede7c2ac50ca5da77e5fc4";
    readonly origin: "stratis";
}, {
    readonly name: "MinusSquareContained";
    readonly sourceName: "minus-square-contained";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "b5f9719b309d5b42a6a32a5b65e0d9dcc5514b630021947120466dcc165bac1b";
    readonly origin: "stratis";
}, {
    readonly name: "Moon01";
    readonly sourceName: "moon01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f024bcb931d23ee7ad1fdb444b157c85ea35bcbf3ce85c93668012e4ecf63e57";
    readonly origin: "stratis";
}, {
    readonly name: "Moon02";
    readonly sourceName: "moon02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e463cd1a0637bcd713710035b7f9dc3f6b168dfdd6e11929b9854838ad05966c";
    readonly origin: "stratis";
}, {
    readonly name: "Mouse";
    readonly sourceName: "mouse";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d695acd42209c36d9373dcb2702c03d288ebdc41e69d9d74b417f9f95ddfb392";
    readonly origin: "stratis";
}, {
    readonly name: "Move";
    readonly sourceName: "move";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8bdbec6084ac733e27efff7b916a593348b408df1a2d4afa88d9426d0cb01bda";
    readonly origin: "stratis";
}, {
    readonly name: "Note01";
    readonly sourceName: "note01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9d28f4bdf211be44a733a013e8df5129b6a2173d911b401b3155d2220c90fca2";
    readonly origin: "stratis";
}, {
    readonly name: "Note02";
    readonly sourceName: "note02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "4cb043ec2db9f88e7a8cd2cace721158e1f04b26ac9574a23c0f482035bd8ef4";
    readonly origin: "stratis";
}, {
    readonly name: "NotificationBox";
    readonly sourceName: "notification-box";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "e4e7b2141454dd802bf7de5e3eadc22276fa0832de28f27f52da422417793574";
    readonly origin: "stratis";
}, {
    readonly name: "NotificationBubble";
    readonly sourceName: "notification-bubble";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "235105981de24ab7020ea475b8326519a9bd4a2295dddec5430f1b9184c91c54";
    readonly origin: "stratis";
}, {
    readonly name: "NotificationSquare01";
    readonly sourceName: "notification-square01";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "622ca611b75796354df584de5b67442241602d3a857394756887a89eab1de3e4";
    readonly origin: "stratis";
}, {
    readonly name: "NotificationSquare02";
    readonly sourceName: "notification-square02";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "8253d0689340bf534b5a139a7784be24cd76475a428718673e078ac2ba0d7556";
    readonly origin: "stratis";
}, {
    readonly name: "Octagon";
    readonly sourceName: "octagon";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "4999619ce227a9aba473f0d7e2cece2abe9d281c1eb510f569431070e214cc0b";
    readonly origin: "stratis";
}, {
    readonly name: "Open";
    readonly sourceName: "open";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d2d3e13d50c59f58d9c9d7f0620a4902c7c828f3219d2d349630a6765051ba69";
    readonly origin: "stratis";
}, {
    readonly name: "Overlap";
    readonly sourceName: "overlap";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e2abd69a34947fb6750723717ebbd6dae04d3ea46e79323b9a136d8ba4371f9f";
    readonly origin: "stratis";
}, {
    readonly name: "Package01";
    readonly sourceName: "package01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8c00bd934874744067e7dfe97a42cbf68124ac16b6594a65ac82dfe6338fc3a3";
    readonly origin: "stratis";
}, {
    readonly name: "Package02";
    readonly sourceName: "package02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "a8955e2cbfce6e2c737b518f0a556971c45caf1084cb4523482b81c5c63d1e6e";
    readonly origin: "stratis";
}, {
    readonly name: "PackageCheck";
    readonly sourceName: "package-check";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "00c141b6339e125f6f17dbdb320155b3da8dfc0d5e7ff014917e7dce0f396a0b";
    readonly origin: "stratis";
}, {
    readonly name: "PackageMinus";
    readonly sourceName: "package-minus";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9c295dbe6d5ab480d8b804294e30b0404aafe2789717a22a55b073b4783d160d";
    readonly origin: "stratis";
}, {
    readonly name: "PackagePlus";
    readonly sourceName: "package-plus";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8652252076d4287de04440ef28dd3db2fe5690654f11b82b3c44291b1434dc17";
    readonly origin: "stratis";
}, {
    readonly name: "PackageX";
    readonly sourceName: "package-x";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "427e92038cb7ca1f2ca76f212d8edebb6c15b6327a9403d5dd423a9031aa767c";
    readonly origin: "stratis";
}, {
    readonly name: "PaintBucket01";
    readonly sourceName: "paint-bucket01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "1e927d2219d0d1117a25b840f4f27234579d19a2d88b5d3afd5d49ef0b71b9c2";
    readonly origin: "stratis";
}, {
    readonly name: "PaintBucket02";
    readonly sourceName: "paint-bucket02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "b6b2aa3d92ef4e268cccfc842851cd1055e19d9c5b003e9d9c25cef6fe1fa3a7";
    readonly origin: "stratis";
}, {
    readonly name: "Palette";
    readonly sourceName: "palette";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "7c8390847544b38749df6b39c64e62ea1134570d8bec54880125ceaf20a21da1";
    readonly origin: "stratis";
}, {
    readonly name: "Paperclip";
    readonly sourceName: "paperclip";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "1555d3fe9530f242c6a195176810ea0059c790f5b9f6382fbfcbfbc767134b01";
    readonly origin: "stratis";
}, {
    readonly name: "Paperclip01";
    readonly sourceName: "paperclip01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "bb46aba9abf70242cb5a4c690c96870a308abc4d015121add3b5a11a553c2905";
    readonly origin: "stratis";
}, {
    readonly name: "Paperclip02";
    readonly sourceName: "paperclip02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "d71bdb85ce85cebce90e928c4f66e2ced3f532dcf67f419c63b7b8c3c27c6c59";
    readonly origin: "stratis";
}, {
    readonly name: "Passport";
    readonly sourceName: "passport";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "455c9a28f1d26539f10a27bdee8d3dbac83b618f0c65abb843f2656d5d1ef2c4";
    readonly origin: "stratis";
}, {
    readonly name: "Password01";
    readonly sourceName: "password01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d0765fe00f75eda0ea18c8bb317a5e60f5a64ed3d695376fde4c5df32060fc76";
    readonly origin: "stratis";
}, {
    readonly name: "Password02";
    readonly sourceName: "password02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "dcece6b3d1fe1b989bbc1b479966f5f20ca202f0fda5493af07f4b58a46720ca";
    readonly origin: "stratis";
}, {
    readonly name: "Pause01";
    readonly sourceName: "pause01";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "fa7e8fb88a43fde8244190bcbbf12c56e9c98f7596c9a4b69eb783505881e1a5";
    readonly origin: "stratis";
}, {
    readonly name: "Pause02";
    readonly sourceName: "pause02";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "4f1a0600f85453243578cebe79ab1d9f97fbab21769411b4c2fb06ddf2269f8e";
    readonly origin: "stratis";
}, {
    readonly name: "Pause03";
    readonly sourceName: "pause03";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "133ae1d80f0dc15dd2d16c4722bbf5f9839c4bad4816b7d02baa756f1fcdd71a";
    readonly origin: "stratis";
}, {
    readonly name: "Pencil01";
    readonly sourceName: "pencil01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "4b09488f4bd9009c1f08eb05b559ed49206a9e6e09944b0a6cd9495b6dc18c8a";
    readonly origin: "stratis";
}, {
    readonly name: "Pencil02";
    readonly sourceName: "pencil02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "41f1de3cea534d2406449765db3da576341be39d9ce5ea238d9d426bdb630f2d";
    readonly origin: "stratis";
}, {
    readonly name: "Pencil03";
    readonly sourceName: "pencil03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "5ea6514452266f9d8cdc5042277322935e3236e9cc36b43b99fb362e4882181d";
    readonly origin: "stratis";
}, {
    readonly name: "Pentagon";
    readonly sourceName: "pentagon";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "bddab04a491b2bd8ccf872b6ff7e8e41661389ba6f8a12bdb8734bc7a091d66a";
    readonly origin: "stratis";
}, {
    readonly name: "PenTool01";
    readonly sourceName: "pen-tool01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "0fb4fb09056ba539b4ea3a60be07f33a9c6ee61624ac1e847b0390a42dcbc7f8";
    readonly origin: "stratis";
}, {
    readonly name: "PenTool02";
    readonly sourceName: "pen-tool02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "169d7620235b4f5d46b85ed171084e959985df31a770d422e99afe2923fa119f";
    readonly origin: "stratis";
}, {
    readonly name: "PenTool03";
    readonly sourceName: "pen-tool03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "0f73df05c8eb0979d1b7cad7c021b9066b07db26b84b541cef9873aee91e2fb5";
    readonly origin: "stratis";
}, {
    readonly name: "PenTool04";
    readonly sourceName: "pen-tool04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e95214ae2e7e1770239499ba54d5e88346684f1f911adc6978e8fe5ab6c4255b";
    readonly origin: "stratis";
}, {
    readonly name: "Percent01";
    readonly sourceName: "percent01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "745ca1dc81fe733340ea00164b930e82de375889b543a86c8ab3957820d5049d";
    readonly origin: "stratis";
}, {
    readonly name: "Percent02";
    readonly sourceName: "percent02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f06258516a8790242f081d938098c6711bb7bb438db1476bc354315cb3bfbd93";
    readonly origin: "stratis";
}, {
    readonly name: "Percent03";
    readonly sourceName: "percent03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "b3db852c4166f1092442ad88d104b802f43a2145eddb3c72c03c7a620d4a0c4d";
    readonly origin: "stratis";
}, {
    readonly name: "Perspective";
    readonly sourceName: "perspective";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9c26f315d00eff91867d6db4be68b774f2901858e25c4197eb3bb30018dac476";
    readonly origin: "stratis";
}, {
    readonly name: "Phone";
    readonly sourceName: "phone";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "6df8c0d9a16670f891edb3399de36c78112233e94086d5cfcf04c742884f8fce";
    readonly origin: "stratis";
}, {
    readonly name: "PhoneCall01";
    readonly sourceName: "phone-call01";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "e6e52030f3b27dc42d9d47e49733b1ac5041de3297922d2b844ee278ea707e05";
    readonly origin: "stratis";
}, {
    readonly name: "PhoneCall02";
    readonly sourceName: "phone-call02";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "3309d60bca1a811a02f4a26fcee55abb8d4a5859e8ec3072765354cb66823fcc";
    readonly origin: "stratis";
}, {
    readonly name: "PhoneDown";
    readonly sourceName: "phone-down";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "dfaf0b06eb2423219d6944eef526f202a0e1d433e61a175bedd56e2cbcd7b378";
    readonly origin: "stratis";
}, {
    readonly name: "PhoneIncoming01";
    readonly sourceName: "phone-incoming01";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "f999340b2bd2e24f6d71b80886c54be4607ec6dc18cb96e176d1c1da1f6e6c7d";
    readonly origin: "stratis";
}, {
    readonly name: "PhoneIncoming02";
    readonly sourceName: "phone-incoming02";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "ac15c2ff323e9b67fd43f72ec0aba0b7800bb2a1be23f2c881cbf16bb3194a6a";
    readonly origin: "stratis";
}, {
    readonly name: "PhoneOff";
    readonly sourceName: "phone-off";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "bf4a23db9880ab49c4a5132b9a07cdd224e865e863ddd5c063ef4305f059692d";
    readonly origin: "stratis";
}, {
    readonly name: "PhoneOutgoing01";
    readonly sourceName: "phone-outgoing01";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "1f62512bb51b1406aa46bcd1950323710c29341981a2f475f88904ec763cc1ec";
    readonly origin: "stratis";
}, {
    readonly name: "PhoneOutgoing02";
    readonly sourceName: "phone-outgoing02";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "243baa394298fbedbb364ebee8bf67089d8d043dc279bf938f74b92d930b3cf8";
    readonly origin: "stratis";
}, {
    readonly name: "PhoneUp";
    readonly sourceName: "phone-up";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "0fdf29fdf65713b810ce71237b8f9364d5336c71b68a98c045d902b3f456f379";
    readonly origin: "stratis";
}, {
    readonly name: "PhoneX";
    readonly sourceName: "phone-x";
    readonly figmaNodeId: null;
    readonly category: "communication";
    readonly sourceHash: "f5447604f900af57cd0e3b4a2a6c57d7f44d0c457ca66d170d2c9c6407f5f4b8";
    readonly origin: "stratis";
}, {
    readonly name: "PieChart01";
    readonly sourceName: "pie-chart01";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "faa498411dae88359740c54fe333078a8112a87ffc5917af5b048f2d2ba28dae";
    readonly origin: "stratis";
}, {
    readonly name: "PieChart02";
    readonly sourceName: "pie-chart02";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "c14d1989d84eacccd10378d534c26c6a597c637977d4ac251e68e007b0b43ec4";
    readonly origin: "stratis";
}, {
    readonly name: "PieChart03";
    readonly sourceName: "pie-chart03";
    readonly figmaNodeId: null;
    readonly category: "data";
    readonly sourceHash: "087b20852538a03d6d30e93d4765ceeb9ca68178ae238186e463a22c70a02bb6";
    readonly origin: "stratis";
}, {
    readonly name: "Plane";
    readonly sourceName: "plane";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "441944936cb0a42aa0761ff00e990835c5f6f2491bcf5d8a4bb6a9a42f92feb3";
    readonly origin: "stratis";
}, {
    readonly name: "Play01";
    readonly sourceName: "play01";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "65291e21c82a9e26f05e3ba872f49be6428dc16362a4ca1db4b2ac03723e1728";
    readonly origin: "stratis";
}, {
    readonly name: "Play02";
    readonly sourceName: "play02";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "14295aa34b9836fd3b59b8e7e292114fba8e9ade74a05faeb14a634b0595578d";
    readonly origin: "stratis";
}, {
    readonly name: "Play03";
    readonly sourceName: "play03";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "d0d24dad42a2f787e4ebb56c8e1eec309e193b8bbfc622f1258aa87ed42f7a0f";
    readonly origin: "stratis";
}, {
    readonly name: "Plug01";
    readonly sourceName: "plug01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "3c88926ccef7d3e82efaaac792825c323b4e3402055019b2fe6d0f0c127e514e";
    readonly origin: "stratis";
}, {
    readonly name: "Plus01";
    readonly sourceName: "plus01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "a089c7c15ddd876dcec2cb87cd5251e97c82b2c682fa83bda355631e237e4b62";
    readonly origin: "stratis";
}, {
    readonly name: "Plus02";
    readonly sourceName: "plus02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f0928c2867578174d20f18d87dc279c082a428aa417f9856ae02284b157db7b5";
    readonly origin: "stratis";
}, {
    readonly name: "Plus03";
    readonly sourceName: "plus03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "4fa0c0772cee786500f87d6183730581f567e0846b1493fec4ee541c71d84338";
    readonly origin: "stratis";
}, {
    readonly name: "Pointer01";
    readonly sourceName: "pointer01";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "4480acf0ede9dac2e724795b81812314b535a46f122f4724c104871aa323ecac";
    readonly origin: "stratis";
}, {
    readonly name: "Pointer02";
    readonly sourceName: "pointer02";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "ba3d6cabf1a04d9e3ef631748417e23313fd51304e84488a6116580588f01d17";
    readonly origin: "stratis";
}, {
    readonly name: "Pointing";
    readonly sourceName: "pointing";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "3af9ac9334d196025c14a32ca6274c50032ee91c7dccb21b0e3a86ffc7f295ae";
    readonly origin: "stratis";
}, {
    readonly name: "Power";
    readonly sourceName: "power";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "3b14354f9ac667ef7d4b4a2eb0381dcb957d125c693470d84432c39dd9326dfa";
    readonly origin: "stratis";
}, {
    readonly name: "Presentation01";
    readonly sourceName: "presentation01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "03d5757321d95c0cc6e3e1ac621bf90882d1b3d811c8cc4a8bf5e313ac4925d5";
    readonly origin: "stratis";
}, {
    readonly name: "Presentation02";
    readonly sourceName: "presentation02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "333fd189e3417115920ca8327613c775f06a5b378474f5f7fdfd3343ae09c8dd";
    readonly origin: "stratis";
}, {
    readonly name: "Presentation03";
    readonly sourceName: "presentation03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "74fc2c68ce4cff45fd7cc7189677179c48b3342e1d516332a0248fbe5c9e53fa";
    readonly origin: "stratis";
}, {
    readonly name: "Progress";
    readonly sourceName: "progress";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "193d4587e6f112fa2f7d0e791ee5253b0bf997d6f4ef737ab36ce45c86e838ad";
    readonly origin: "stratis";
}, {
    readonly name: "Quote";
    readonly sourceName: "quote";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e0d0d37f099ee465f87e52df7c3ee007727a7f50cb67bb82deb6c680511e02c6";
    readonly origin: "stratis";
}, {
    readonly name: "Receipt";
    readonly sourceName: "receipt";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "c607b1ff7e226aa39c2d9de22d0e341460bad0c4c53a598ae9bdecb368ed6efd";
    readonly origin: "stratis";
}, {
    readonly name: "ReceiptLines";
    readonly sourceName: "receipt-lines";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "852fee4d62cc7ab7cc583d2ef5c54e3e758f33ef8424a999c5296f53f286bd96";
    readonly origin: "stratis";
}, {
    readonly name: "Refresh01";
    readonly sourceName: "refresh01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "fb0f2fd60ae678efa73cc24ac1c8358bb394eb26cd516b2fad69efc19df34fbf";
    readonly origin: "stratis";
}, {
    readonly name: "Refresh01Alt2";
    readonly sourceName: "refresh011";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "c8c9e80ee1cfa7408706871d8091e71a53929d5880d190e03d7b0bf5fb799ae4";
    readonly origin: "stratis";
}, {
    readonly name: "Rss";
    readonly sourceName: "rss";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "a42e3b7e743ec62e25b87867bc4410c6cbfc9b59eddc8c7c3195f3661a3f80f1";
    readonly origin: "stratis";
}, {
    readonly name: "Ruler";
    readonly sourceName: "ruler";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "dfe94d8a1f773a3d3c9506e2fc40a5d08a88d71ab63f9c451bac829d0f4ab457";
    readonly origin: "stratis";
}, {
    readonly name: "Save01";
    readonly sourceName: "save01";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "df4a32a9628ddddef15edf9d414452af3c6e68b3c4db8b51373c18ad2ce856f4";
    readonly origin: "stratis";
}, {
    readonly name: "Save02";
    readonly sourceName: "save02";
    readonly figmaNodeId: null;
    readonly category: "files";
    readonly sourceHash: "631cae3a2988859a28d01b8739819b52dc3e48e4f1622d518d685ac2547af101";
    readonly origin: "stratis";
}, {
    readonly name: "Scale01";
    readonly sourceName: "scale01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "626e43777e3a52e8b80e1d9a5977d69ec223cd3791db75e59d91402e74e78c76";
    readonly origin: "stratis";
}, {
    readonly name: "Scale02";
    readonly sourceName: "scale02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "19af5d445b0e13f2b418a707cebe54cab0f7e72850ba081f6389b8f1c5a97a98";
    readonly origin: "stratis";
}, {
    readonly name: "Scale03";
    readonly sourceName: "scale03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d291b3025ff32633ae9c02de9b0533ff9f92520f73f7b0d5c749328c9f97ba1b";
    readonly origin: "stratis";
}, {
    readonly name: "Scan";
    readonly sourceName: "scan";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "54a62a9d99d990043892e83f8f007105ff7f87c5d460575499b2c521d24a521d";
    readonly origin: "stratis";
}, {
    readonly name: "ScanAlt2";
    readonly sourceName: "scan1";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "53322b68bd8f4734ab59af77f54796920a5536f5e75cf1ebb8c83b0fbee798d5";
    readonly origin: "stratis";
}, {
    readonly name: "Scissors01";
    readonly sourceName: "scissors01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e303a53e0bb287c28edbe1b7383f65e4395111f8c46f48544cc7b561ed650b2a";
    readonly origin: "stratis";
}, {
    readonly name: "Scissors02";
    readonly sourceName: "scissors02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f2fa8b32b96028002c78fcb44a0a1ebba8bd233c01360713dd218ddb83a4228d";
    readonly origin: "stratis";
}, {
    readonly name: "Scissors03";
    readonly sourceName: "scissors03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "60fca8cec6014c05c02356ee79664dbd0bb63c86f2cc617c7dff08bd0c7edb11";
    readonly origin: "stratis";
}, {
    readonly name: "Scissors04";
    readonly sourceName: "scissors04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f4d58f086059d582a18cfbb0939000178127acb311c60a9733b956c85baaeb0f";
    readonly origin: "stratis";
}, {
    readonly name: "Search01";
    readonly sourceName: "search01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "bc5e641f025395abf30e0d63224be7ac347fe4439669aeadd6c1deabfa1e8503";
    readonly origin: "stratis";
}, {
    readonly name: "Search02";
    readonly sourceName: "search02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "3c248d41ccf1f96ff14e65405aa1523194100011bc61bd8ba115dc05d29bebae";
    readonly origin: "stratis";
}, {
    readonly name: "Send01";
    readonly sourceName: "send01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "225007973b9ae51cde2cade6a73ec075e41973cdc8f119a6c4c08f8c6ec3e8d3";
    readonly origin: "stratis";
}, {
    readonly name: "Send02";
    readonly sourceName: "send02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e13837eb321a81a0aed718b3496202473a9616d100f5926cd390b31f1400d74f";
    readonly origin: "stratis";
}, {
    readonly name: "Send03";
    readonly sourceName: "send03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9bfcd4269d3979df919e251cd0b3fded0fc0bd3ea8b451d466dc6719b1663169";
    readonly origin: "stratis";
}, {
    readonly name: "Server01";
    readonly sourceName: "server01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "42bb57e1b4dc333b51fff596f0d542c9d70d3e8aa22a1985fb2c88950e00bf85";
    readonly origin: "stratis";
}, {
    readonly name: "Server02";
    readonly sourceName: "server02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "3473d4f7a427125c8496d2cc4efae4d3284878dc1c2379d2fd316926adb12aef";
    readonly origin: "stratis";
}, {
    readonly name: "Server03";
    readonly sourceName: "server03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "7ec2d35d65d912b6d4026323fbf3c242aade4b4db61e3fe89c14935d9aad2e92";
    readonly origin: "stratis";
}, {
    readonly name: "Server04";
    readonly sourceName: "server04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "7ec2d35d65d912b6d4026323fbf3c242aade4b4db61e3fe89c14935d9aad2e92";
    readonly origin: "stratis";
}, {
    readonly name: "Server05";
    readonly sourceName: "server05";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "32bcfa1ae98ec028511c01f6a4ae29fa416eb7b6653943aa6a5dba413b20017a";
    readonly origin: "stratis";
}, {
    readonly name: "Server06";
    readonly sourceName: "server06";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "74b2fc0360f24290e0b3bf579716c3185403e6b45a13b1d098e694a574dc1a80";
    readonly origin: "stratis";
}, {
    readonly name: "ServerDown";
    readonly sourceName: "server-down";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "72c33a8426f0130834d4c25cc798b0b3eccfbb69f179a3bb60f185a01c5ec2e5";
    readonly origin: "stratis";
}, {
    readonly name: "ServerUp";
    readonly sourceName: "server-up";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f2920ced188ac8e83ec154ea72981b4e4ff79c52d4faf30ad773c266c4b8f335";
    readonly origin: "stratis";
}, {
    readonly name: "Settings";
    readonly sourceName: "settings";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "712342b17218afb66e99b27ac8a351734c94b5140b8346b9f8fc68d1aa6d359b";
    readonly origin: "stratis";
}, {
    readonly name: "Share";
    readonly sourceName: "share";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9efa690f7af1e8456db9f69ef7e75b8bf26cfa3ee781f3fa82ef9ffe49b3b603";
    readonly origin: "stratis";
}, {
    readonly name: "ShareAlt2";
    readonly sourceName: "share1";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "de4a5955e22ecdef772e35cb765a82aec41795ff23d47d44635ae3dac6b335be";
    readonly origin: "stratis";
}, {
    readonly name: "Shield01";
    readonly sourceName: "shield01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "7ece71b71a98f41f28cbe976320882480aaf7a38e203d5107cfcc6111ec25a3f";
    readonly origin: "stratis";
}, {
    readonly name: "Shield02";
    readonly sourceName: "shield02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "1839f5f24f0cca977209e36343e422bcd4047bc64bca9672c7e4ceae0ad7f39a";
    readonly origin: "stratis";
}, {
    readonly name: "ShieldCheck";
    readonly sourceName: "shield-check";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "48aa7a609e927175ef09db972aefd9859dea8f47adbed69092801160132b981c";
    readonly origin: "stratis";
}, {
    readonly name: "ShieldPlus";
    readonly sourceName: "shield-plus";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e519bdd3c6b3e2f2492bcca5c0a652a37407a0682520abbaff86f1adf792487f";
    readonly origin: "stratis";
}, {
    readonly name: "Shuffle";
    readonly sourceName: "shuffle";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "b3e659549856435be75a38185e2037c56facefac8bf6144e84b569eb1ae72c1f";
    readonly origin: "stratis";
}, {
    readonly name: "Signal";
    readonly sourceName: "signal";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9ec1cc7653b0ae7af3b1142f32a7f6829f728c4965380510e2ef1979c8c84702";
    readonly origin: "stratis";
}, {
    readonly name: "Skew";
    readonly sourceName: "skew";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d122fc12089fd1ccbd52872e93b4b0e48388d52aa66c5b94f2ac976727333767";
    readonly origin: "stratis";
}, {
    readonly name: "SkipBack";
    readonly sourceName: "skip-back";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "4a4ba8fc027f7d008e2c29f2c9d1fc15f0729d396be59dc75e7a2d0a2af3c16b";
    readonly origin: "stratis";
}, {
    readonly name: "SkipForward";
    readonly sourceName: "skip-forward";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "60330a6e3c9ce008c385c78c3ca1af2a177398d48a43b361f9f6eb75280bb117";
    readonly origin: "stratis";
}, {
    readonly name: "Slash01Backward";
    readonly sourceName: "slash01-backward";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "bfe6cb481fe913fcafd825fd48fa4b6e4d6b2ae91aa996df5ca2b71a2ca7223e";
    readonly origin: "stratis";
}, {
    readonly name: "Slash01Forward";
    readonly sourceName: "slash01-forward";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "579b61a61580c724ec2b74a0fd003885fdc591a6ccd8fe2e3aedbf183e52c47d";
    readonly origin: "stratis";
}, {
    readonly name: "Slash02Forward";
    readonly sourceName: "slash02-forward";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "dbf8c2154a6d30196bb6cde60dcbd61358692f74f4b1569c322f5a5a2700d739";
    readonly origin: "stratis";
}, {
    readonly name: "Slash02ForwardAlt2";
    readonly sourceName: "slash02-forward1";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "de013adb2e26326d40f5f4bdb611b9b1850adae50d7983c0aae29e79766cd5fa";
    readonly origin: "stratis";
}, {
    readonly name: "SmileyHappy";
    readonly sourceName: "smiley-happy";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "c662cfb483e15f724be96fe1603be61d46ae07f7e4d83e46aabe9db4e8a232cb";
    readonly origin: "stratis";
}, {
    readonly name: "SmileyHappyPlus";
    readonly sourceName: "smiley-happy-plus";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "a4d308b79352bc4cf349bfd8007ed7464fc765089f31b9495689aece2d669403";
    readonly origin: "stratis";
}, {
    readonly name: "SmileyNeutral";
    readonly sourceName: "smiley-neutral";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "bc6b972da0af68a6cae18fed905041e551fad6dc3f8de9aee7947848ce940679";
    readonly origin: "stratis";
}, {
    readonly name: "SmileySad";
    readonly sourceName: "smiley-sad";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "b5d507f57153a7412cca67c4ae789b58e24b20bde5e7bdd9163bf8944b81077c";
    readonly origin: "stratis";
}, {
    readonly name: "SmileyWink";
    readonly sourceName: "smiley-wink";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "30c6c02684f525b103b43ff8a0665693b546203dbbc567eeb1783da5ec5a06f9";
    readonly origin: "stratis";
}, {
    readonly name: "Snowflake";
    readonly sourceName: "snowflake";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8e3a4381de6826657704d7cbb0daccbe2dc9bb00beafdd16db7e7d28fbe65447";
    readonly origin: "stratis";
}, {
    readonly name: "SortHorizontal";
    readonly sourceName: "sort-horizontal";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "2621302807285f45beb9f27c211826228eb974920b88f05187a08be8a976ff97";
    readonly origin: "stratis";
}, {
    readonly name: "SortVertical01";
    readonly sourceName: "sort-vertical01";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "be9c9565c885d9101bc28c34703eea961dfd07a42b4f0e26470a18a25b08cda4";
    readonly origin: "stratis";
}, {
    readonly name: "SortVertical02";
    readonly sourceName: "sort-vertical02";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "44336b067dfc1af3f4227e57a7a67b889c6ceef9c08618e198a5634723d88654";
    readonly origin: "stratis";
}, {
    readonly name: "SpaceHeight";
    readonly sourceName: "space-height";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "8fd9202226f0c20efc441c38d6345ade15b358f47d872e54161d3e5e03a81648";
    readonly origin: "stratis";
}, {
    readonly name: "SpaceHorizontal";
    readonly sourceName: "space-horizontal";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "2efe4c9f761e0b31a7787b8be88703822cc954fe28e282caffe8ab34c9bce6ff";
    readonly origin: "stratis";
}, {
    readonly name: "SpaceVertical";
    readonly sourceName: "space-vertical";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "c2bcb7b03717bc0f65c79d5768285f5a5ee66c4c38d603a76262a88b41c6d764";
    readonly origin: "stratis";
}, {
    readonly name: "SpaceWidth";
    readonly sourceName: "space-width";
    readonly figmaNodeId: null;
    readonly category: "layout";
    readonly sourceHash: "70dbaf53e4acdd48ca7ec5002494830593800b2f264b79a997e6df64d1d2b02a";
    readonly origin: "stratis";
}, {
    readonly name: "Speaker";
    readonly sourceName: "speaker";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9da148f28172bca252a5be4d134ea9705dae68b44667490b5b4c63498c3ea2c9";
    readonly origin: "stratis";
}, {
    readonly name: "Square";
    readonly sourceName: "square";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "61148de3fc860acb1dc941b78efe43374240b49ea9ee999bb019346afa790093";
    readonly origin: "stratis";
}, {
    readonly name: "Star01";
    readonly sourceName: "star01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "43febc172fb3eb55a468dc75ee837a5defe9b75564ce82c0debf02eb2138f0dc";
    readonly origin: "stratis";
}, {
    readonly name: "Star02";
    readonly sourceName: "star02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d2f1beb78db795e9c3f4ac143d035cc9f14889b16f9be4290f688cc121b9352c";
    readonly origin: "stratis";
}, {
    readonly name: "Stars";
    readonly sourceName: "stars";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "6b4b045f4f753c44083b2af262d21a94b19fb40f2f1736eb04e5b93177949d24";
    readonly origin: "stratis";
}, {
    readonly name: "Stop01";
    readonly sourceName: "stop01";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "541df1217427d9b7221a1a9109c1dc755df1138539159a24458fbca6704afb75";
    readonly origin: "stratis";
}, {
    readonly name: "Stop02";
    readonly sourceName: "stop02";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "d3425437282e0899aa8e8673a729f056cd989106f6c0dfc1d43f57487a26f137";
    readonly origin: "stratis";
}, {
    readonly name: "StopCircleContained";
    readonly sourceName: "stop-circle-contained";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "e2aedd2e9e8f8457f7130a1d9e052b178bdcf62576cf2b36fd56d9bb7a9c9844";
    readonly origin: "stratis";
}, {
    readonly name: "Stopwatch01";
    readonly sourceName: "stopwatch01";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "3bac1a697ae11c6283a1e5f5618c5679d55f1d3daf4c27867cc76e4cd68c7b86";
    readonly origin: "stratis";
}, {
    readonly name: "Stopwatch02";
    readonly sourceName: "stopwatch02";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "56312f4ff756b19dc64ad886c0a4bd2f05cd80ce5bab3d6e7570664b019e8a6c";
    readonly origin: "stratis";
}, {
    readonly name: "Stopwatch03";
    readonly sourceName: "stopwatch03";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "e770e1904ba22737850b2621c9488d14feaa82054b17007e2a1b2315245e084f";
    readonly origin: "stratis";
}, {
    readonly name: "Stopwatch04";
    readonly sourceName: "stopwatch04";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "8d03bcb880c55d12beca2bae97e95dbc2c6569766de0dc9d6b6c3f1a2db5617c";
    readonly origin: "stratis";
}, {
    readonly name: "Stopwatch05";
    readonly sourceName: "stopwatch05";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "60702a3499e0beb4d5c0fbf7960abf8fe5fbc6416567f95b0d568fe6890691d4";
    readonly origin: "stratis";
}, {
    readonly name: "StopwatchOff";
    readonly sourceName: "stopwatch-off";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "5ef32124fac1ea5a325f2f853f4335f259141ef92005b33e2eee5e3e89293fbd";
    readonly origin: "stratis";
}, {
    readonly name: "StopwatchSnooze";
    readonly sourceName: "stopwatch-snooze";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "e657d2c47db1f4da7d628756fae0fe0a556d080be9c999bb308c0b3437778f6a";
    readonly origin: "stratis";
}, {
    readonly name: "Sun01";
    readonly sourceName: "sun01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e90d629bd44d28bdd3a9625eb417a03f8e0c701ca7156525e26d71840f9ec5bc";
    readonly origin: "stratis";
}, {
    readonly name: "Sun02";
    readonly sourceName: "sun02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "a43b44ed37529e65f67d098ba69c05ec4f1d6fc75bbb474d2c471865b6fc11bc";
    readonly origin: "stratis";
}, {
    readonly name: "Sun03";
    readonly sourceName: "sun03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "1d27e5385081b245d8e393b6439ddaede95e3b5dcc0978342f02796e04835fbc";
    readonly origin: "stratis";
}, {
    readonly name: "SunDown";
    readonly sourceName: "sun-down";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d685bf7e27b986d3b6a8ab2d2a7ee1c9248bcfe7d51a1baeea55686faf1b8673";
    readonly origin: "stratis";
}, {
    readonly name: "SunUp";
    readonly sourceName: "sun-up";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "c2022e7da3d5f6b13fe01538fb4058365f6264dfa8cffa31a998d8b811035f68";
    readonly origin: "stratis";
}, {
    readonly name: "Superscript";
    readonly sourceName: "superscript";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "c9f61ad9756987c9d47b2b64b9392ee7d76226aad22bd245d4fab9ac700d71bf";
    readonly origin: "stratis";
}, {
    readonly name: "Table";
    readonly sourceName: "table";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "4683fbf2b372a92a1e9a1f8b6caa432e2f8617e77dc3b8a1b6293986ed2bfe89";
    readonly origin: "stratis";
}, {
    readonly name: "Tag";
    readonly sourceName: "tag";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8519f134334ab332a64c3c418dfe4faa9f202a9dd01933acf1288f91fc528d92";
    readonly origin: "stratis";
}, {
    readonly name: "Target01";
    readonly sourceName: "target01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "8aae63ae2fa0ffceadd593b8c4a8648a5454b671245a612168093ee6e7f5a84e";
    readonly origin: "stratis";
}, {
    readonly name: "Target01Alt2";
    readonly sourceName: "target011";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "b924f24cfe2bd38917c02f3df100367127c97f9b556e2373ff8a519289a9bc3f";
    readonly origin: "stratis";
}, {
    readonly name: "Target02";
    readonly sourceName: "target02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f5bc8e53a3c550d6e95e215b3bfd8b8aaad0f8d78f4b425afd9ef2b0130d037d";
    readonly origin: "stratis";
}, {
    readonly name: "Target02Alt2";
    readonly sourceName: "target021";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "776c7925b9e4fcb08cc5d49b33c234e5bf41ae2493f5aa8be18e40a097b2891b";
    readonly origin: "stratis";
}, {
    readonly name: "Target03";
    readonly sourceName: "target03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9fff48a599fb1c9056924ab0a8b837ca52eb6933c9b947506e941690b5a4d989";
    readonly origin: "stratis";
}, {
    readonly name: "Target04";
    readonly sourceName: "target04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f6432772203e08321b5e0fba7cce1eb76187a8caac801cbbe234308443d18998";
    readonly origin: "stratis";
}, {
    readonly name: "Temperature01";
    readonly sourceName: "temperature01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "394b5514998175e76d155000a528bfe4ac8b3e72db70a0954cb11e94477d5a7b";
    readonly origin: "stratis";
}, {
    readonly name: "Temperature02";
    readonly sourceName: "temperature02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "a49049803823bf6120c8980cd072345612cfa9b99508f3cd6cf3a2a2c10b56e0";
    readonly origin: "stratis";
}, {
    readonly name: "Temperature03";
    readonly sourceName: "temperature03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d46749f4c4bd598ecf73c91bad73e69162aeb1bb079be39c1b206ce83791d798";
    readonly origin: "stratis";
}, {
    readonly name: "Temperature04";
    readonly sourceName: "temperature04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "d8ed7a354456e96f714d91999fea83bee913751d669bcda27cdb0bae7a053c11";
    readonly origin: "stratis";
}, {
    readonly name: "Terminal";
    readonly sourceName: "terminal";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "a66f293dfb5ed0a07ede3e16331b8f8aea99cfd1580173b797ca41a599883bc4";
    readonly origin: "stratis";
}, {
    readonly name: "TextInput01";
    readonly sourceName: "text-input01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "72e84759894a1cb43cc11283ea86109ac158c31f90c1d54d228a9afde06a7b88";
    readonly origin: "stratis";
}, {
    readonly name: "TextInput02";
    readonly sourceName: "text-input02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "2ae310ccedca85e51403fb77238878fb63b57ddc430dd87afd81e729e31059c2";
    readonly origin: "stratis";
}, {
    readonly name: "ThumbDown";
    readonly sourceName: "thumb-down";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "3a15babb10bc7a9049355feb450173070e8ab48067b51cada82c00d9276a47e1";
    readonly origin: "stratis";
}, {
    readonly name: "ThumbUp";
    readonly sourceName: "thumb-up";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ae299092779d5b275b20c398eabee4eaac5c36a02e6978f8026b49e988c8c840";
    readonly origin: "stratis";
}, {
    readonly name: "Ticket01";
    readonly sourceName: "ticket01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "1ea8cb834fb872947af5e9446efe6e0612f7dddbdc42b61f551db02c957f56ba";
    readonly origin: "stratis";
}, {
    readonly name: "Ticket02";
    readonly sourceName: "ticket02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9046ad9329d8eacd65a85d278fabb8f1d30f81e0ccea60eb8a660b1913d2f69e";
    readonly origin: "stratis";
}, {
    readonly name: "ToggleRight";
    readonly sourceName: "toggle-right";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "694f6add2d1ca0af972e9be858a6201959a33d3a8bf97e971913d1898781916b";
    readonly origin: "stratis";
}, {
    readonly name: "ToogleLeft";
    readonly sourceName: "toogle-left";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "e6fd2faf6c099646f279956ea44e89eaef240537fd7055db27508ebbcf36308a";
    readonly origin: "stratis";
}, {
    readonly name: "Train";
    readonly sourceName: "train";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "f0ce483603a19fa0a8d8777b2d1ca1f588797860b173327d553aae7c150b209b";
    readonly origin: "stratis";
}, {
    readonly name: "TrainAlt2";
    readonly sourceName: "train1";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "b5b22ad3ef4e1d04f6b6fd60e81832fe9bbdba0f3083f89cb11b1dce6fb4336e";
    readonly origin: "stratis";
}, {
    readonly name: "Transform";
    readonly sourceName: "transform";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "929d2f6d73089270e31497e6d2342dee63a72cbd0fc237e8a1ff8dead7e55185";
    readonly origin: "stratis";
}, {
    readonly name: "Trash01";
    readonly sourceName: "trash01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "63b96cabbf87f12c0dd65fc0d1b4f9d3f6594c318f2014bb7f67de7287990386";
    readonly origin: "stratis";
}, {
    readonly name: "Trash02";
    readonly sourceName: "trash02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "3cc108e3f4ba4bdef1d76c8e25b269c92bb545a3ae53f582c969d87f4d9bb433";
    readonly origin: "stratis";
}, {
    readonly name: "Trash03";
    readonly sourceName: "trash03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "610b303548dbdd203b5a8ba08070c19793593553912f90a0183771cee09ccb65";
    readonly origin: "stratis";
}, {
    readonly name: "Trash04";
    readonly sourceName: "trash04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "79339192d30450879c2d9fe853e8adea41532cbd0f8cd5d434ecc8bd7ea0a500";
    readonly origin: "stratis";
}, {
    readonly name: "TrendDown01";
    readonly sourceName: "trend-down01";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "53f81f4908552991560c5a73a20a8b4d5d35864a02cc55e967946978b2e188e8";
    readonly origin: "stratis";
}, {
    readonly name: "TrendDown02";
    readonly sourceName: "trend-down02";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "50443d3d30b19d4bec4ed256b0c21a5cd862c8f8139a6478ebebbe3cbca84cb6";
    readonly origin: "stratis";
}, {
    readonly name: "TrendUp01";
    readonly sourceName: "trend-up01";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "359e798587d421fa38da1cfb3a829c2e8ceef3b4a02f1a6c25ed9053fb7f001f";
    readonly origin: "stratis";
}, {
    readonly name: "TrendUp02";
    readonly sourceName: "trend-up02";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "caebaca191aa4698e04b4a9268428b386e16c22557e3f2780419eb8eb0efcce8";
    readonly origin: "stratis";
}, {
    readonly name: "Triangle";
    readonly sourceName: "triangle";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "a1ca73a799a27d918ba2d01088704071ebcba7c896bb3fd372c3a562f1b59b82";
    readonly origin: "stratis";
}, {
    readonly name: "Truck";
    readonly sourceName: "truck";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "fddc060b450a84731495814f13d5ad3926e4bd13c090611f521352d38f99d9d0";
    readonly origin: "stratis";
}, {
    readonly name: "Tv";
    readonly sourceName: "tv";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "42bbd1d717611de7755c06116b75a3c7469310ce0003c25d30e0fb39edf87497";
    readonly origin: "stratis";
}, {
    readonly name: "Type01";
    readonly sourceName: "type01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "3afcbb89ba7fc0001553dc52e1d42880b54d1c2495ce6dc9cb0f53f475378b78";
    readonly origin: "stratis";
}, {
    readonly name: "Type02";
    readonly sourceName: "type02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "283e9939f9b630e0dd7fef25d1a8929cf5b1aaf191ff525fd1a930292e40f29c";
    readonly origin: "stratis";
}, {
    readonly name: "Type03";
    readonly sourceName: "type03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "a42e50c1d1b825c6ebf0bf01cf39c1077669ee8707385f2bb560f7ffffe56668";
    readonly origin: "stratis";
}, {
    readonly name: "TypeStrike01";
    readonly sourceName: "type-strike01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "1ca93de04457c7fabd7b15aa0690d2968a99ecfef250137f417fd8537d3d4d2a";
    readonly origin: "stratis";
}, {
    readonly name: "TypeStrike02";
    readonly sourceName: "type-strike02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "51c3b8c5b28444098c59e46d57894184e5dda1b2ebec942b51aa150adf150c63";
    readonly origin: "stratis";
}, {
    readonly name: "Umbrella";
    readonly sourceName: "umbrella";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "68bfdc584029841fd1bef18f5a8e3ca2249613db8c580098dbbc5339919b5580";
    readonly origin: "stratis";
}, {
    readonly name: "Umbrella01";
    readonly sourceName: "umbrella01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "2c107f28c2637b3f3b1042b92e830b36594c0e0e0c89e4d1bc34e18505bb15df";
    readonly origin: "stratis";
}, {
    readonly name: "Umbrella02";
    readonly sourceName: "umbrella02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "0e3d7e3813ff88a85fedb1f391827168984e67abe7a3ad46b64f5bf253fb06b9";
    readonly origin: "stratis";
}, {
    readonly name: "Underline01";
    readonly sourceName: "underline01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "3828cf9cefebdf7636fd737fa532525242f87035bf183960b229cb03daffa20d";
    readonly origin: "stratis";
}, {
    readonly name: "Underline02";
    readonly sourceName: "underline02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "2a8687970cd4e7729fb577c3ebeecfc117cd243215de202b882e0a2b5b5aebb8";
    readonly origin: "stratis";
}, {
    readonly name: "Union";
    readonly sourceName: "union";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "ef548e80b76d912d0d3098f13fe36e1f4386c181f09b5a13bbeb70be4ae25685";
    readonly origin: "stratis";
}, {
    readonly name: "Upload01";
    readonly sourceName: "upload01";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "1c68e6326ca9ee63e71d0f0b4404067250425cf378b6d7707eff8f105508967f";
    readonly origin: "stratis";
}, {
    readonly name: "Upload02";
    readonly sourceName: "upload02";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "f5c34d00deef85da2ace4b54050597990d0bb7e8804f5101b01ef5ab07f214f7";
    readonly origin: "stratis";
}, {
    readonly name: "Upload03";
    readonly sourceName: "upload03";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "1ed6d7d729c484f8d3dc81e24cee83ad1a42e8d2d6905af2a653479675f97b78";
    readonly origin: "stratis";
}, {
    readonly name: "Upload04";
    readonly sourceName: "upload04";
    readonly figmaNodeId: null;
    readonly category: "navigation";
    readonly sourceHash: "bb1abbc7b367e393576af641820a23c0f2a12e64be235ab8c9ef2e40d4f1b8ea";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfile01";
    readonly sourceName: "user-profile01";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "718c19241ae7d5a9ab1b1112a218643a35ce9ababc3183edf5588314ca6fe4cb";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfile02";
    readonly sourceName: "user-profile02";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "7fd7e4122e7578fac4d3f3919e289521030795aa3fa645ea6ff50dabab1e4f07";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfile03";
    readonly sourceName: "user-profile03";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "2fc71f5d45b34a73364a0858c2111276ea82bde4ed4cdd0f6bef93a93ff4c26c";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfile03Alt2";
    readonly sourceName: "user-profile031";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "daf1efcd8bfe1ee168ea2b9025ce8d886c2016b8daf929a979090f12f17a46b6";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfileAdd01";
    readonly sourceName: "user-profile-add01";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "431370744b06d0a5a7d69149352e3d90184a837112c715fe7e1beeba5d85e234";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfileAdd02";
    readonly sourceName: "user-profile-add02";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "551161e8f0139d10785c9d3e394de2c529264992b6515b75c76a0026ad0da806";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfileCheck";
    readonly sourceName: "user-profile-check";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "40c34e3dda830f894bb2595b78645a90f19f8c38e013bbca6a4726c30b4037eb";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfileCircle";
    readonly sourceName: "user-profile-circle";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "323233529098d688c88ee183ced890391c043e84112bce7fb0972b5f52a6158b";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfileDown";
    readonly sourceName: "user-profile-down";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "7b74bb897db72b1b78647ab1a9465fc40fcff4c5b149f6669dacd5db9b88bfef";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfileGroup";
    readonly sourceName: "user-profile-group";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "5263625694a860436419b2df688e5c6cd40dacc95e905d2d7be686a6f17f0827";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfileLeft";
    readonly sourceName: "user-profile-left";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "e09c414cddcd60b84576318e07eac18303bc167e1f7e064ea35c26760d715666";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfileMinus";
    readonly sourceName: "user-profile-minus";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "d365d7574111f45df01512ab1facd4058edefa6d925aaa414fbfbb3a34f8b184";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfileRight";
    readonly sourceName: "user-profile-right";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "a0dd0ffdcacad391a1928aab034c697dfa85fd05ea99f7c6d5bf4d7f120938f2";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfileSquare";
    readonly sourceName: "user-profile-square";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "7866864bcc2100166407f12f00007d6c83a525a6457f4da5da74854153198fd7";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfileStar";
    readonly sourceName: "user-profile-star";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "4368404802b9ba4d906d042c964dcf9e4aba0b57db7c88eeaab2a1e9734a1179";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfileUp";
    readonly sourceName: "user-profile-up";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "ec6d059908d0d41ab948a8e3f9ce98ff2e2a5415fc66360e353eeeb0b0eb375c";
    readonly origin: "stratis";
}, {
    readonly name: "UserProfileX";
    readonly sourceName: "user-profile-x";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "92bc48507589260c0a3a2503fd23c1fbf4b09fefa21074a828e439021d87c202";
    readonly origin: "stratis";
}, {
    readonly name: "UsersProfiles01";
    readonly sourceName: "users-profiles01";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "709ef554b2ec10777d29b9145c70a5107ee0c23f2b185a6aea295ab8db97f3f1";
    readonly origin: "stratis";
}, {
    readonly name: "UsersProfiles02";
    readonly sourceName: "users-profiles02";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "dd85d4dee6ca4c86b520bb36039401cc697d3bd62fab4f0b5d911781a4bfaf06";
    readonly origin: "stratis";
}, {
    readonly name: "UsersProfiles03";
    readonly sourceName: "users-profiles03";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "32e3f2b8cce387bfdf9e17ed4cce0b0face5c341169c9169591aefce8aae1085";
    readonly origin: "stratis";
}, {
    readonly name: "UsersProfilesCheck";
    readonly sourceName: "users-profiles-check";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "66aa6fa74651db0cadcf9c79563a2f8c89622912300f8f7bce779f7436676d51";
    readonly origin: "stratis";
}, {
    readonly name: "UsersProfilesDown";
    readonly sourceName: "users-profiles-down";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "02a48b68a717b36e2f138889fd92d6493c214ced01239ce7cf56e886ed253c7f";
    readonly origin: "stratis";
}, {
    readonly name: "UsersProfilesLeft";
    readonly sourceName: "users-profiles-left";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "727467e8a7370c89ab3072fad7f28db10f5c02867fccd26fa0a37636d665789e";
    readonly origin: "stratis";
}, {
    readonly name: "UsersProfilesMinus";
    readonly sourceName: "users-profiles-minus";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "1311e52a420db664000cb9cfe4438676917f49ad40da268656a759fce5119cf3";
    readonly origin: "stratis";
}, {
    readonly name: "UsersProfilesPlus";
    readonly sourceName: "users-profiles-plus";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "5af450f7df7f82b8558fd762b0da58ee672de6e7ce9fcc7624d09bc96cd98fd3";
    readonly origin: "stratis";
}, {
    readonly name: "UsersProfilesRight";
    readonly sourceName: "users-profiles-right";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "cf9ef57abc8bb500226fb3330669fbac770a2adf6d76ddcb34078392ece44edf";
    readonly origin: "stratis";
}, {
    readonly name: "UsersProfilesUp";
    readonly sourceName: "users-profiles-up";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "13beb5a64d5f2297456e77eb8cdcf79541a33640d850d7a94a08c443db1d76e6";
    readonly origin: "stratis";
}, {
    readonly name: "UsersProfilesX";
    readonly sourceName: "users-profiles-x";
    readonly figmaNodeId: null;
    readonly category: "people";
    readonly sourceHash: "92bc48507589260c0a3a2503fd23c1fbf4b09fefa21074a828e439021d87c202";
    readonly origin: "stratis";
}, {
    readonly name: "Variant";
    readonly sourceName: "variant";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9403e64b2490e3cd7df6d3f6a6e83bf75b1a9841cf66c6ae57086438db10a20a";
    readonly origin: "stratis";
}, {
    readonly name: "VideoOff";
    readonly sourceName: "video-off";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "1ae0f192f66b7e5b5d58c9941e16e2b627cf9871041ef02541960725be057960";
    readonly origin: "stratis";
}, {
    readonly name: "VideoOn";
    readonly sourceName: "video-on";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "ffcd16f9a53025f3c5e396f327ce7f893b0b6c49bcc5a70a6922a63b9f835c8f";
    readonly origin: "stratis";
}, {
    readonly name: "Volume01";
    readonly sourceName: "volume01";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "23a5a16e1afa5157930e382bdf3c9100584ee3d96c53c0c20c09b7ba1538d1c3";
    readonly origin: "stratis";
}, {
    readonly name: "Volume02";
    readonly sourceName: "volume02";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "6402d3de7aaebba7bc0a67d301a2d832d0e53751f23d231ae3586e6b5b35010e";
    readonly origin: "stratis";
}, {
    readonly name: "Volume03";
    readonly sourceName: "volume03";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "a2be7e24d4aefde1c748f0873c67fd50b15e3b8d49446e389f9fc33552b488c7";
    readonly origin: "stratis";
}, {
    readonly name: "Volume04";
    readonly sourceName: "volume04";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "c49fa52afd3c2e15947cfe39f3b31fea9defe5565119c40e1d6a5c8a24d7b4b4";
    readonly origin: "stratis";
}, {
    readonly name: "Volume05";
    readonly sourceName: "volume05";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "d694d9c2dd69da4624e3c236832433725536c5a9e5193fcfb843ae07a4a18583";
    readonly origin: "stratis";
}, {
    readonly name: "Volume06";
    readonly sourceName: "volume06";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "3516ca35d94c16ac94ada536fb325daedc261f734b740bad8f0704ac27d7fd8a";
    readonly origin: "stratis";
}, {
    readonly name: "Volume07";
    readonly sourceName: "volume07";
    readonly figmaNodeId: null;
    readonly category: "media";
    readonly sourceHash: "d553370016fed783e15ff33aac44b0f8d1f2c7341db52434f271d8d8ca129f3d";
    readonly origin: "stratis";
}, {
    readonly name: "Wallert04";
    readonly sourceName: "wallert04";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "c68c2a0041bfcd1b63eec6e596dfae12d051f643ac0ed7ba35e78420f5edb2d9";
    readonly origin: "stratis";
}, {
    readonly name: "Wallet01";
    readonly sourceName: "wallet01";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "d0fa4936d5190beb6fcae9cee1de5ead38b63a1240f58e32d84f2878408a66da";
    readonly origin: "stratis";
}, {
    readonly name: "Wallet02";
    readonly sourceName: "wallet02";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "ec6844416c5e0f34f079f40bdaaffa7c34010fcdebd28668b0239c56970910b8";
    readonly origin: "stratis";
}, {
    readonly name: "Wallet03";
    readonly sourceName: "wallet03";
    readonly figmaNodeId: null;
    readonly category: "finance";
    readonly sourceHash: "b1a78219f025d34973fdeec289e0b2335b93c1e0edbc5cc23fb08f3bd61a00a8";
    readonly origin: "stratis";
}, {
    readonly name: "Watch01";
    readonly sourceName: "watch01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "302e5c31c6a69fd7371bab4ff5769178f2ea9a3b493d79de8f4299cba40b87ee";
    readonly origin: "stratis";
}, {
    readonly name: "Watch02";
    readonly sourceName: "watch02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "3afe1f0160f88e05f2188fe9fe0954af36fc2a4080f1c9e3d3f19a1ca525a294";
    readonly origin: "stratis";
}, {
    readonly name: "Waveform";
    readonly sourceName: "waveform";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "01461895730b4a2fe8a3471c0311b0119f08b7b29d1d34cdf73604bd40f04210";
    readonly origin: "stratis";
}, {
    readonly name: "Webcam";
    readonly sourceName: "webcam";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "0801a35fa98085a30555b77d7503d40472912867f792dedc8de6e4637c135895";
    readonly origin: "stratis";
}, {
    readonly name: "WifiOff";
    readonly sourceName: "wifi-off";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "3c615e1e7b93ddc1709ff9363906d1faf162419043779ddf85756b26f2f07586";
    readonly origin: "stratis";
}, {
    readonly name: "WifiOn";
    readonly sourceName: "wifi-on";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "4b0c291602a6ff71cfb91c0e5a17655025850b57a6b43e0b9482322be2f8c877";
    readonly origin: "stratis";
}, {
    readonly name: "Wind01";
    readonly sourceName: "wind01";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "07872de68da322fe2a2339cc5ca33ea5137dd9ec30f1568765280ccdf5b33789";
    readonly origin: "stratis";
}, {
    readonly name: "Wind02";
    readonly sourceName: "wind02";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "9620ef9611b99f6506b1d0ea12af402b15c694cd92213e51b75bc80e839f88c5";
    readonly origin: "stratis";
}, {
    readonly name: "Wind03";
    readonly sourceName: "wind03";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "5bb6be89df531502f4dfea3944b083176df096262b6bf8ba68ce3c26ad17a11e";
    readonly origin: "stratis";
}, {
    readonly name: "Wrench";
    readonly sourceName: "wrench";
    readonly figmaNodeId: null;
    readonly category: "development";
    readonly sourceHash: "d4173810771cb1c508753b8d4bb97b27037b9430e399260390826340a3a61360";
    readonly origin: "stratis";
}, {
    readonly name: "X01";
    readonly sourceName: "x01";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "ee92a48f689540a6bafc605fafa0e6a5a21a7a4b57cdb25a61e8b1dc0baa2776";
    readonly origin: "stratis";
}, {
    readonly name: "X02";
    readonly sourceName: "x02";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "f3244e5b6ee080c5148278955367abef67180941be52ece885aa9ec6379ff6a9";
    readonly origin: "stratis";
}, {
    readonly name: "X03";
    readonly sourceName: "x03";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "81250fe6d0d841a063a2b29f8530cd94866a380a83e8c8d09515517c6f7b2e72";
    readonly origin: "stratis";
}, {
    readonly name: "XCircleContained";
    readonly sourceName: "x-circle-contained";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "34e60c43240965ed158368e96e478462e750f13406a9486cb30f848b014f279d";
    readonly origin: "stratis";
}, {
    readonly name: "XSquareContained";
    readonly sourceName: "x-square-contained";
    readonly figmaNodeId: null;
    readonly category: "feedback";
    readonly sourceHash: "18ab519a09024e97ee1f8e99859223fd0cad166a70ff497f69f3b42ad802a2e2";
    readonly origin: "stratis";
}, {
    readonly name: "Youtube";
    readonly sourceName: "youtube";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "995fca02d29592eea8a8a3c352a89e8ddaca8d63cb704b4479e70cb8cd53a147";
    readonly origin: "stratis";
}, {
    readonly name: "Zap";
    readonly sourceName: "zap";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "390ad450abaf19f676d659ddc74b198cbbb77bb04f4a38eab78524ea036d41db";
    readonly origin: "extra";
}, {
    readonly name: "ZoomIn";
    readonly sourceName: "zoom-in";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "5a5690f3272010eaf6a7cbbdc220bea5a5cd94eba6cb348868f413aaf20e8b07";
    readonly origin: "stratis";
}, {
    readonly name: "ZoomOut";
    readonly sourceName: "zoom-out";
    readonly figmaNodeId: null;
    readonly category: "general";
    readonly sourceHash: "b25cb1ccd33097e0656fe8664f64371b5b162b40739d8dce84cfae660f6235bb";
    readonly origin: "stratis";
}];
/** Other export names for icons in `iconNames` (alias → icon). */
export declare const iconAliases: {
    readonly DotsHorizontal: "DotHorizontal";
    readonly FilterLines: "Filter";
    readonly IssueClosed: "CheckContained";
    readonly ListBullet: "List";
    readonly PanelLeft: "LayoutLeft";
    readonly RefreshCw: "ArrowRotateRight01";
    readonly SearchMd: "Search01";
};
