# iOS 记账应用设计与实现

## 应用概述
这是一个专为iOS平台设计的简洁高效记账应用，帮助用户轻松记录、分类和分析个人财务收支情况。应用采用现代化UI设计，提供直观的统计图表和预算管理功能。

## 核心功能
1. **交易记录**：快速记录收入和支出，支持多种支付方式
2. **分类管理**：预设常用收支分类，支持自定义分类
3. **统计分析**：提供日/周/月/年维度的收支统计和可视化图表
4. **预算管理**：设置月度预算，超支提醒功能
5. **数据安全**：本地数据加密存储，支持iCloud同步
6. **导出功能**：支持将数据导出为CSV格式

## 技术架构
- **开发语言**：Swift 5.8+
- **UI框架**：SwiftUI (兼容iOS 14+)
- **数据存储**：Core Data + CloudKit
- **图表库**：Charts
- **状态管理**：Combine

## 项目结构
```
AccountingApp/
├── Models/
│   ├── Transaction.swift       # 交易记录模型
│   ├── Category.swift          # 分类模型
│   └── Budget.swift            # 预算模型
├── ViewModels/
│   ├── TransactionViewModel.swift
│   ├── CategoryViewModel.swift
│   ├── BudgetViewModel.swift
│   └── StatisticsViewModel.swift
├── Views/
│   ├── MainView.swift          # 主界面
│   ├── TransactionListView.swift
│   ├── AddTransactionView.swift
│   ├── CategoryManagementView.swift
│   ├── StatisticsView.swift
│   └── BudgetView.swift
├── Services/
│   ├── DataStoreService.swift  # 数据存储服务
│   └── CloudSyncService.swift  # 云同步服务
└── Utils/
    ├── Constants.swift
    └── Helpers.swift
```

## 关键代码实现
### 1. 交易记录模型
```swift
// Models/Transaction.swift
import Foundation
import CoreData

enum TransactionType: String, CaseIterable {
    case income = "收入"
    case expense = "支出"
}

enum PaymentMethod: String, CaseIterable {
    case cash = "现金"
    case creditCard = "信用卡"
    case debitCard = "借记卡"
    case mobilePayment = "移动支付"
}

@objc(Transaction)
public class Transaction: NSManagedObject {
    @NSManaged public var id: UUID
    @NSManaged public var amount: Double
    @NSManaged public var type: String
    @NSManaged public var category: Category
    @NSManaged public var paymentMethod: String
    @NSManaged public var date: Date
    @NSManaged public var note: String?
}
```

### 2. 主界面视图
```swift
// Views/MainView.swift
import SwiftUI

enum Tab { case transactions, statistics, budget, settings }

struct MainView: View {
    @State private var selectedTab = Tab.transactions
    @StateObject private var transactionViewModel = TransactionViewModel()
    @StateObject private var statisticsViewModel = StatisticsViewModel()
    @StateObject private var budgetViewModel = BudgetViewModel()

    var body: some View {
        TabView(selection: $selectedTab) {
            TransactionListView(viewModel: transactionViewModel)
                .tabItem { Label("交易", systemImage: "list.bullet") }
                .tag(Tab.transactions)

            StatisticsView(viewModel: statisticsViewModel)
                .tabItem { Label("统计", systemImage: "chart.pie") }
                .tag(Tab.statistics)

            BudgetView(viewModel: budgetViewModel)
                .tabItem { Label("预算", systemImage: "wallet") }
                .tag(Tab.budget)

            SettingsView()
                .tabItem { Label("设置", systemImage: "gear") }
                .tag(Tab.settings)
        }
        .accentColor(.blue)
        .onAppear {
            transactionViewModel.fetchTransactions()
            statisticsViewModel.updateStatistics()
            budgetViewModel.fetchBudgets()
        }
    }
}
```

## 开发环境要求
- Xcode 14.0+
- macOS 13.0+
- iOS 14.0+
- CocoaPods (用于依赖管理)

## 依赖库
在项目的Podfile中添加以下依赖：
```ruby
pod 'Charts', '~> 4.0.0'
```

## 使用教程
1. **添加交易**：点击主界面下方的"+"按钮，选择交易类型、分类、金额和日期，点击保存。
2. **查看统计**：切换到"统计"标签，查看不同维度的收支统计图表。
3. **设置预算**：切换到"预算"标签，点击"添加预算"，设置类别和金额。
4. **管理分类**：进入"设置"界面，点击"分类管理"，可以添加、编辑或删除分类。

## 后续扩展功能
1. 支持多币种
2. 添加财务目标功能
3. 集成银行账户自动同步
4. 提供财务健康报告
5. 支持黑暗模式

## Windows系统开发指南
由于Xcode只能在macOS上运行，Windows用户开发iOS应用有以下几种解决方案：

### 1. 使用虚拟机运行macOS
- 需要一台配置较高的电脑（建议16GB内存以上）
- 安装虚拟机软件（如VMware Workstation或VirtualBox）
- 下载macOS镜像并创建虚拟机
- 在虚拟机中安装Xcode和必要的开发工具

### 2. 使用远程Mac服务器
- 租用Mac云服务器（如MacStadium、AWS Mac实例）
- 通过远程桌面连接到Mac服务器
- 在远程服务器上安装Xcode并进行开发
- 使用版本控制工具（如Git）在本地和远程服务器之间同步代码

### 3. 使用跨平台开发工具
- **Flutter**：Google开发的跨平台框架，可使用Dart语言开发iOS和Android应用
- **React Native**：Facebook开发的跨平台框架，使用JavaScript/TypeScript开发
- **.NET MAUI**：微软开发的跨平台框架，使用C#开发

### 针对本项目的建议
如果您希望继续使用Swift和SwiftUI开发，可以选择虚拟机或远程Mac服务器方案。如果您愿意使用其他语言，可以考虑Flutter或React Native重写项目。

## 注意事项
- 应用需要iOS 14.0或更高版本
- iCloud同步功能需要用户登录Apple ID
- 首次使用时需要授予应用存储权限
- Windows系统开发iOS应用需要额外的硬件或服务支持