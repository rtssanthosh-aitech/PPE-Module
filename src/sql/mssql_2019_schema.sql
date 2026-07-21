-- =========================================================================================
-- ADC ENERGY SYSTEMS LLC - PPE MANAGEMENT SYSTEM
-- Microsoft SQL Server 2019 (RTM / Enterprise / Standard)
-- Database Architecture & Integration Connector Schema
-- Compatibility: SQL Server 2019 (15.x) & Azure SQL Database
-- Created: 2026
-- =========================================================================================

IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'ADC_PPE_DB')
BEGIN
    CREATE DATABASE [ADC_PPE_DB];
END
GO

USE [ADC_PPE_DB];
GO

-- Set recommended SQL Server 2019 database settings
ALTER DATABASE [ADC_PPE_DB] SET COMPATIBILITY_LEVEL = 150;
ALTER DATABASE [ADC_PPE_DB] SET READ_COMMITTED_SNAPSHOT ON WITH ROLLBACK IMMEDIATE;
GO

-- =========================================================================================
-- 1. COMPANIES TABLE
-- =========================================================================================
IF OBJECT_ID(N'dbo.Companies', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Companies (
        CompanyID NVARCHAR(50) NOT NULL CONSTRAINT PK_Companies PRIMARY KEY,
        Code NVARCHAR(50) NOT NULL CONSTRAINT UQ_Companies_Code UNIQUE,
        Name NVARCHAR(150) NOT NULL,
        CreatedAt DATETIME2(7) NOT NULL CONSTRAINT DF_Companies_CreatedAt DEFAULT SYSUTCDATETIME()
    );
END
GO

-- =========================================================================================
-- 2. PROJECTS TABLE
-- =========================================================================================
IF OBJECT_ID(N'dbo.Projects', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Projects (
        ProjectID NVARCHAR(50) NOT NULL CONSTRAINT PK_Projects PRIMARY KEY,
        CompanyID NVARCHAR(50) NOT NULL CONSTRAINT FK_Projects_Companies FOREIGN KEY REFERENCES dbo.Companies(CompanyID),
        Code NVARCHAR(50) NOT NULL CONSTRAINT UQ_Projects_Code UNIQUE,
        Name NVARCHAR(150) NOT NULL,
        Location NVARCHAR(255) NULL,
        CreatedAt DATETIME2(7) NOT NULL CONSTRAINT DF_Projects_CreatedAt DEFAULT SYSUTCDATETIME()
    );
END
GO

-- =========================================================================================
-- 3. PPE CATEGORIES TABLE
-- =========================================================================================
IF OBJECT_ID(N'dbo.PPECategories', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.PPECategories (
        CategoryID NVARCHAR(50) NOT NULL CONSTRAINT PK_PPECategories PRIMARY KEY,
        CategoryName NVARCHAR(100) NOT NULL CONSTRAINT UQ_PPECategories_Name UNIQUE,
        IconName NVARCHAR(50) NULL,
        Description NVARCHAR(500) NULL,
        CreatedAt DATETIME2(7) NOT NULL CONSTRAINT DF_PPECategories_CreatedAt DEFAULT SYSUTCDATETIME()
    );
END
GO

-- =========================================================================================
-- 4. STOCK ITEMS TABLE (INVENTORY MASTER)
-- =========================================================================================
IF OBJECT_ID(N'dbo.StockItems', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.StockItems (
        ItemID NVARCHAR(50) NOT NULL CONSTRAINT PK_StockItems PRIMARY KEY,
        CategoryID NVARCHAR(50) NOT NULL CONSTRAINT FK_StockItems_PPECategories FOREIGN KEY REFERENCES dbo.PPECategories(CategoryID),
        ItemCode NVARCHAR(50) NOT NULL CONSTRAINT UQ_StockItems_Code UNIQUE,
        ItemName NVARCHAR(200) NOT NULL,
        Unit NVARCHAR(30) NOT NULL, -- e.g., 'Pairs', 'Pcs', 'Sets', 'Boxes'
        CurrentStock INT NOT NULL CONSTRAINT DF_StockItems_CurrentStock DEFAULT 0,
        MinReorderLevel INT NOT NULL CONSTRAINT DF_StockItems_MinReorder DEFAULT 10,
        UnitPrice DECIMAL(18,2) NOT NULL CONSTRAINT DF_StockItems_UnitPrice DEFAULT 0.00,
        Specifications NVARCHAR(MAX) NULL,
        ReplacementIntervalDays INT NOT NULL CONSTRAINT DF_StockItems_ReplacementInterval DEFAULT 180,
        LastUpdated DATETIME2(7) NOT NULL CONSTRAINT DF_StockItems_LastUpdated DEFAULT SYSUTCDATETIME()
    );
END
GO

-- =========================================================================================
-- 5. EMPLOYEES TABLE
-- =========================================================================================
IF OBJECT_ID(N'dbo.Employees', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Employees (
        EmployeeID NVARCHAR(50) NOT NULL CONSTRAINT PK_Employees PRIMARY KEY,
        EmployeeCode NVARCHAR(50) NOT NULL CONSTRAINT UQ_Employees_Code UNIQUE,
        FullName NVARCHAR(150) NOT NULL,
        Department NVARCHAR(100) NOT NULL,
        Designation NVARCHAR(100) NOT NULL,
        CompanyID NVARCHAR(50) NOT NULL CONSTRAINT FK_Employees_Companies FOREIGN KEY REFERENCES dbo.Companies(CompanyID),
        ProjectID NVARCHAR(50) NOT NULL CONSTRAINT FK_Employees_Projects FOREIGN KEY REFERENCES dbo.Projects(ProjectID),
        Phone NVARCHAR(30) NULL,
        Email NVARCHAR(150) NULL,
        IsActive BIT NOT NULL CONSTRAINT DF_Employees_IsActive DEFAULT 1,
        CreatedAt DATETIME2(7) NOT NULL CONSTRAINT DF_Employees_CreatedAt DEFAULT SYSUTCDATETIME()
    );
END
GO

-- =========================================================================================
-- 6. HIRED EMPLOYEES / SUBCONTRACTOR WORKERS TABLE
-- =========================================================================================
IF OBJECT_ID(N'dbo.HiredEmployees', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.HiredEmployees (
        HiredEmployeeID NVARCHAR(50) NOT NULL CONSTRAINT PK_HiredEmployees PRIMARY KEY,
        WorkerCode NVARCHAR(50) NOT NULL CONSTRAINT UQ_HiredEmployees_Code UNIQUE,
        WorkerName NVARCHAR(150) NOT NULL,
        ContractorName NVARCHAR(150) NOT NULL,
        GatePassNo NVARCHAR(50) NOT NULL,
        Trade NVARCHAR(100) NOT NULL,
        ProjectID NVARCHAR(50) NOT NULL CONSTRAINT FK_HiredEmployees_Projects FOREIGN KEY REFERENCES dbo.Projects(ProjectID),
        CreatedAt DATETIME2(7) NOT NULL CONSTRAINT DF_HiredEmployees_CreatedAt DEFAULT SYSUTCDATETIME()
    );
END
GO

-- =========================================================================================
-- 7. ISSUANCE RECORDS TABLE (HEADER)
-- =========================================================================================
IF OBJECT_ID(N'dbo.IssuanceRecords', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.IssuanceRecords (
        IssuanceID NVARCHAR(50) NOT NULL CONSTRAINT PK_IssuanceRecords PRIMARY KEY,
        IssuanceNo NVARCHAR(50) NOT NULL CONSTRAINT UQ_IssuanceRecords_No UNIQUE,
        IssuanceDate DATETIME2(7) NOT NULL CONSTRAINT DF_IssuanceRecords_Date DEFAULT SYSUTCDATETIME(),
        CompanyName NVARCHAR(150) NOT NULL,
        ProjectName NVARCHAR(150) NOT NULL,
        EmployeeID NVARCHAR(50) NOT NULL CONSTRAINT FK_IssuanceRecords_Employees FOREIGN KEY REFERENCES dbo.Employees(EmployeeID),
        EmployeeCode NVARCHAR(50) NOT NULL,
        EmployeeName NVARCHAR(150) NOT NULL,
        Department NVARCHAR(100) NOT NULL,
        IssuedBy NVARCHAR(150) NOT NULL,
        Status NVARCHAR(50) NOT NULL CONSTRAINT DF_IssuanceRecords_Status DEFAULT 'Completed', -- Completed, Pending Approval, Cancelled
        CreatedAt DATETIME2(7) NOT NULL CONSTRAINT DF_IssuanceRecords_CreatedAt DEFAULT SYSUTCDATETIME()
    );
END
GO

-- =========================================================================================
-- 8. ISSUANCE ITEMS TABLE (DETAILS)
-- =========================================================================================
IF OBJECT_ID(N'dbo.IssuanceItems', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.IssuanceItems (
        IssuanceItemID NVARCHAR(50) NOT NULL CONSTRAINT PK_IssuanceItems PRIMARY KEY,
        IssuanceID NVARCHAR(50) NOT NULL CONSTRAINT FK_IssuanceItems_IssuanceRecords FOREIGN KEY REFERENCES dbo.IssuanceRecords(IssuanceID) ON DELETE CASCADE,
        ItemCode NVARCHAR(50) NOT NULL,
        ItemName NVARCHAR(200) NOT NULL,
        CategoryName NVARCHAR(100) NOT NULL,
        Unit NVARCHAR(30) NOT NULL,
        Quantity INT NOT NULL,
        Reason NVARCHAR(255) NULL, -- 'Initial Issue', 'Damage Replacement', 'Loss Replacement', etc.
        DeductionApplied BIT NOT NULL CONSTRAINT DF_IssuanceItems_Deduction DEFAULT 0
    );
END
GO

-- =========================================================================================
-- 9. HIRED WORKER ISSUANCE RECORDS TABLE
-- =========================================================================================
IF OBJECT_ID(N'dbo.HiredIssuanceRecords', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.HiredIssuanceRecords (
        HiredIssuanceID NVARCHAR(50) NOT NULL CONSTRAINT PK_HiredIssuanceRecords PRIMARY KEY,
        IssuanceNo NVARCHAR(50) NOT NULL CONSTRAINT UQ_HiredIssuanceRecords_No UNIQUE,
        IssuanceDate DATETIME2(7) NOT NULL CONSTRAINT DF_HiredIssuanceRecords_Date DEFAULT SYSUTCDATETIME(),
        ContractorName NVARCHAR(150) NOT NULL,
        GatePassNo NVARCHAR(50) NOT NULL,
        WorkerName NVARCHAR(150) NOT NULL,
        WorkerCode NVARCHAR(50) NOT NULL,
        ProjectName NVARCHAR(150) NOT NULL,
        ItemCode NVARCHAR(50) NOT NULL,
        ItemName NVARCHAR(200) NOT NULL,
        Unit NVARCHAR(30) NOT NULL,
        Quantity INT NOT NULL,
        IsReturnable BIT NOT NULL CONSTRAINT DF_HiredIssuanceRecords_Returnable DEFAULT 1,
        ReturnStatus NVARCHAR(50) NOT NULL CONSTRAINT DF_HiredIssuanceRecords_Status DEFAULT 'Issued', -- 'Issued', 'Returned', 'Overdue'
        IssuedBy NVARCHAR(150) NOT NULL,
        CreatedAt DATETIME2(7) NOT NULL CONSTRAINT DF_HiredIssuanceRecords_CreatedAt DEFAULT SYSUTCDATETIME()
    );
END
GO

-- =========================================================================================
-- 10. MATERIAL REQUESTS TABLE (MR HEADER)
-- =========================================================================================
IF OBJECT_ID(N'dbo.MaterialRequests', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.MaterialRequests (
        RequestID NVARCHAR(50) NOT NULL CONSTRAINT PK_MaterialRequests PRIMARY KEY,
        MRNo NVARCHAR(50) NOT NULL CONSTRAINT UQ_MaterialRequests_MRNo UNIQUE,
        RequestDate DATETIME2(7) NOT NULL CONSTRAINT DF_MaterialRequests_Date DEFAULT SYSUTCDATETIME(),
        RequestedBy NVARCHAR(150) NOT NULL,
        ProjectName NVARCHAR(150) NOT NULL,
        Priority NVARCHAR(20) NOT NULL CONSTRAINT DF_MaterialRequests_Priority DEFAULT 'Medium', -- 'Low', 'Medium', 'High', 'Urgent'
        Status NVARCHAR(30) NOT NULL CONSTRAINT DF_MaterialRequests_Status DEFAULT 'Submitted', -- 'Draft', 'Submitted', 'Approved', 'Fulfilled', 'Rejected'
        CreatedAt DATETIME2(7) NOT NULL CONSTRAINT DF_MaterialRequests_CreatedAt DEFAULT SYSUTCDATETIME()
    );
END
GO

-- =========================================================================================
-- 11. MATERIAL REQUEST ITEMS TABLE (MR DETAILS)
-- =========================================================================================
IF OBJECT_ID(N'dbo.MaterialRequestItems', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.MaterialRequestItems (
        MRItemID NVARCHAR(50) NOT NULL CONSTRAINT PK_MaterialRequestItems PRIMARY KEY,
        RequestID NVARCHAR(50) NOT NULL CONSTRAINT FK_MaterialRequestItems_MaterialRequests FOREIGN KEY REFERENCES dbo.MaterialRequests(RequestID) ON DELETE CASCADE,
        ItemCode NVARCHAR(50) NOT NULL,
        ItemName NVARCHAR(200) NOT NULL,
        Quantity INT NOT NULL,
        Unit NVARCHAR(30) NOT NULL,
        Remarks NVARCHAR(500) NULL
    );
END
GO

-- =========================================================================================
-- 12. MSSQL CONNECTOR AUDIT LOG TABLE
-- =========================================================================================
IF OBJECT_ID(N'dbo.MSSQLSyncAuditLogs', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.MSSQLSyncAuditLogs (
        LogID INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_MSSQLSyncAuditLogs PRIMARY KEY,
        SyncTimestamp DATETIME2(7) NOT NULL CONSTRAINT DF_MSSQLSyncAuditLogs_Time DEFAULT SYSUTCDATETIME(),
        SyncType NVARCHAR(50) NOT NULL, -- 'INVENTORY', 'ISSUANCE', 'MATERIAL_REQUEST', 'EMPLOYEES', 'FULL_SYNC'
        RecordsProcessed INT NOT NULL DEFAULT 0,
        Status NVARCHAR(20) NOT NULL, -- 'SUCCESS', 'FAILED', 'WARNING'
        Details NVARCHAR(MAX) NULL,
        ExecutedBy NVARCHAR(100) NOT NULL CONSTRAINT DF_MSSQLSyncAuditLogs_User DEFAULT 'ADC MS SQL 2019 Connector'
    );
END
GO

-- =========================================================================================
-- PERFORMANCE INDEXES (FOR HIGH-SPEED ENTERPRISE QUERIES)
-- =========================================================================================
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_StockItems_CategoryID' AND object_id = OBJECT_ID(N'dbo.StockItems'))
    CREATE NONCLUSTERED INDEX IX_StockItems_CategoryID ON dbo.StockItems(CategoryID);

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_Employees_Company_Project' AND object_id = OBJECT_ID(N'dbo.Employees'))
    CREATE NONCLUSTERED INDEX IX_Employees_Company_Project ON dbo.Employees(CompanyID, ProjectID);

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_IssuanceRecords_Emp_Date' AND object_id = OBJECT_ID(N'dbo.IssuanceRecords'))
    CREATE NONCLUSTERED INDEX IX_IssuanceRecords_Emp_Date ON dbo.IssuanceRecords(EmployeeID, IssuanceDate DESC);

IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_IssuanceItems_IssuanceID' AND object_id = OBJECT_ID(N'dbo.IssuanceItems'))
    CREATE NONCLUSTERED INDEX IX_IssuanceItems_IssuanceID ON dbo.IssuanceItems(IssuanceID);
GO

-- =========================================================================================
-- COMPLIANCE AND MONITORING VIEWS
-- =========================================================================================

-- View: Inventory Stock Alert Summary
CREATE OR ALTER VIEW dbo.vw_StockSummary
AS
SELECT 
    s.ItemID,
    s.ItemCode,
    s.ItemName,
    c.CategoryName,
    s.Unit,
    s.CurrentStock,
    s.MinReorderLevel,
    s.UnitPrice,
    (s.CurrentStock * s.UnitPrice) AS TotalInventoryValue,
    CASE 
        WHEN s.CurrentStock = 0 THEN 'CRITICAL OUT OF STOCK'
        WHEN s.CurrentStock <= s.MinReorderLevel THEN 'LOW STOCK WARNING'
        ELSE 'OPTIMAL'
    END AS StockStatus,
    s.ReplacementIntervalDays,
    s.LastUpdated
FROM dbo.StockItems s
INNER JOIN dbo.PPECategories c ON s.CategoryID = c.CategoryID;
GO

-- View: Comprehensive Issuance Detailed Audit
CREATE OR ALTER VIEW dbo.vw_PPEIssuanceDetails
AS
SELECT 
    h.IssuanceNo,
    h.IssuanceDate,
    h.CompanyName,
    h.ProjectName,
    h.EmployeeCode,
    h.EmployeeName,
    h.Department,
    i.ItemCode,
    i.ItemName,
    i.CategoryName,
    i.Unit,
    i.Quantity,
    i.Reason,
    i.DeductionApplied,
    h.IssuedBy,
    h.Status
FROM dbo.IssuanceRecords h
INNER JOIN dbo.IssuanceItems i ON h.IssuanceID = i.IssuanceID;
GO

-- =========================================================================================
-- STORED PROCEDURE: PROCESS PPE ISSUANCE AND ATOMICALLY DEDUCT INVENTORY
-- =========================================================================================
CREATE OR ALTER PROCEDURE dbo.sp_ProcessPPEIssuance
    @IssuanceID NVARCHAR(50),
    @IssuanceNo NVARCHAR(50),
    @CompanyName NVARCHAR(150),
    @ProjectName NVARCHAR(150),
    @EmployeeID NVARCHAR(50),
    @EmployeeCode NVARCHAR(50),
    @EmployeeName NVARCHAR(150),
    @Department NVARCHAR(100),
    @IssuedBy NVARCHAR(150),
    @ItemCode NVARCHAR(50),
    @ItemName NVARCHAR(200),
    @CategoryName NVARCHAR(100),
    @Unit NVARCHAR(30),
    @Quantity INT,
    @Reason NVARCHAR(255),
    @DeductionApplied BIT
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRANSACTION;
    BEGIN TRY
        -- Check current stock
        DECLARE @AvailableStock INT;
        SELECT @AvailableStock = CurrentStock FROM dbo.StockItems WHERE ItemCode = @ItemCode;

        IF @AvailableStock IS NULL
        BEGIN
            RAISERROR('Item Code %s does not exist in inventory.', 16, 1, @ItemCode);
            ROLLBACK TRANSACTION;
            RETURN;
        END

        IF @AvailableStock < @Quantity
        BEGIN
            RAISERROR('Insufficient stock for %s. Available: %d, Requested: %d.', 16, 1, @ItemCode, @AvailableStock, @Quantity);
            ROLLBACK TRANSACTION;
            RETURN;
        END

        -- Insert Header if not existing
        IF NOT EXISTS (SELECT 1 FROM dbo.IssuanceRecords WHERE IssuanceID = @IssuanceID)
        BEGIN
            INSERT INTO dbo.IssuanceRecords 
            (IssuanceID, IssuanceNo, IssuanceDate, CompanyName, ProjectName, EmployeeID, EmployeeCode, EmployeeName, Department, IssuedBy, Status)
            VALUES 
            (@IssuanceID, @IssuanceNo, SYSUTCDATETIME(), @CompanyName, @ProjectName, @EmployeeID, @EmployeeCode, @EmployeeName, @Department, @IssuedBy, 'Completed');
        END

        -- Insert Detail Item
        DECLARE @ItemID NVARCHAR(50) = N'item-' + CAST(NEWID() AS NVARCHAR(36));
        INSERT INTO dbo.IssuanceItems 
        (IssuanceItemID, IssuanceID, ItemCode, ItemName, CategoryName, Unit, Quantity, Reason, DeductionApplied)
        VALUES 
        (@ItemID, @IssuanceID, @ItemCode, @ItemName, @CategoryName, @Unit, @Quantity, @Reason, @DeductionApplied);

        -- Deduct Stock
        UPDATE dbo.StockItems 
        SET CurrentStock = CurrentStock - @Quantity,
            LastUpdated = SYSUTCDATETIME()
        WHERE ItemCode = @ItemCode;

        COMMIT TRANSACTION;
        SELECT 1 AS Success, 'PPE Issuance and Inventory deduction completed successfully' AS Message;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;
GO

-- =========================================================================================
-- INITIAL SEED DATA FOR ADC ENERGY SYSTEMS MS SQL 2019 DATABASE
-- =========================================================================================

-- Seed Companies
IF NOT EXISTS (SELECT 1 FROM dbo.Companies)
BEGIN
    INSERT INTO dbo.Companies (CompanyID, Code, Name) VALUES 
    ('comp-1', 'ADC-HO', 'ADC Energy Systems LLC - Head Office'),
    ('comp-2', 'ADC-DIST', 'ADC District Cooling Projects Division'),
    ('comp-3', 'ADC-MEP', 'ADC MEP Contracting Division');
END

-- Seed Projects
IF NOT EXISTS (SELECT 1 FROM dbo.Projects)
BEGIN
    INSERT INTO dbo.Projects (ProjectID, CompanyID, Code, Name, Location) VALUES 
    ('proj-1', 'comp-1', 'PRJ-DCP-01', 'DCP Plant #4 - Al Maryah Island', 'Abu Dhabi'),
    ('proj-2', 'comp-2', 'PRJ-DCP-02', 'District Cooling Network Expansion - Business Bay', 'Dubai'),
    ('proj-3', 'comp-3', 'PRJ-MEP-03', 'Commercial Tower HVAC Infrastructure', 'Sharjah');
END

-- Seed PPE Categories
IF NOT EXISTS (SELECT 1 FROM dbo.PPECategories)
BEGIN
    INSERT INTO dbo.PPECategories (CategoryID, CategoryName, IconName, Description) VALUES 
    ('cat-head', 'Head Protection', 'HardHat', 'Safety helmets, chinstraps, and bump caps compliant with ANSI Z89.1'),
    ('cat-foot', 'Footwear', 'Footprints', 'Steel toe safety boots, electrical hazard shoes compliant with ASTM F2413'),
    ('cat-eye', 'Eye & Face Protection', 'Glasses', 'Anti-fog safety goggles, face shields, welding visors'),
    ('cat-hand', 'Hand Protection', 'Hand', 'Cut-resistant gloves, chemical gloves, high-dexterity work gloves'),
    ('cat-body', 'High-Vis & Bodywear', 'Shirt', 'Class 2/3 high-visibility safety vests, coveralls, flame retardant wear'),
    ('cat-fall', 'Fall Protection', 'ShieldAlert', 'Full body harnesses, shock-absorbing lanyards, lifelines EN 361');
END

-- Seed Stock Items
IF NOT EXISTS (SELECT 1 FROM dbo.StockItems)
BEGIN
    INSERT INTO dbo.StockItems (ItemID, CategoryID, ItemCode, ItemName, Unit, CurrentStock, MinReorderLevel, UnitPrice, Specifications, ReplacementIntervalDays) VALUES 
    ('stk-101', 'cat-head', 'PPE-HD-001', 'V-Gard Safety Helmet White (ADC Logo)', 'Pcs', 120, 25, 45.00, 'MSA V-Gard Vented with Fas-Trac III Ratchet Suspension', 365),
    ('stk-102', 'cat-foot', 'PPE-FT-002', 'Red Wing Steel Toe Safety Boots - Brown (EU 42)', 'Pairs', 45, 15, 280.00, 'ASTM F2413-18 M/I/C EH, Oil/Slip Resistant Outsole', 180),
    ('stk-103', 'cat-eye', 'PPE-EY-003', '3M SecureFit Anti-Fog Safety Glasses (Clear)', 'Pcs', 210, 40, 18.50, 'ANSI Z87.1+ Scratch Resistant UV Filter', 90),
    ('stk-104', 'cat-hand', 'PPE-HN-004', 'Ansell Cut-Resistant Gloves (Level D)', 'Pairs', 180, 50, 22.00, 'EN 388:2016 Cut D, Nitrile Palm Coating', 60),
    ('stk-105', 'cat-body', 'PPE-BD-005', 'High-Visibility LED Reflective Vest (Orange/Navy)', 'Pcs', 95, 30, 35.00, 'EN ISO 20471 Class 2 with ID Badge Pocket', 180),
    ('stk-106', 'cat-fall', 'PPE-FL-006', 'Miller Full Body Harness w/ Twin Lanyard', 'Sets', 28, 10, 420.00, 'EN 361 / EN 355 Scaffold Hooks & D-Rings', 365);
END

-- Seed Initial Sync Log
INSERT INTO dbo.MSSQLSyncAuditLogs (SyncType, RecordsProcessed, Status, Details, ExecutedBy) 
VALUES ('INITIAL_DB_SETUP', 6, 'SUCCESS', 'Microsoft SQL Server 2019 Database Schema & Seed Data Initialized Successfully for ADC Energy Systems.', 'System Installer');

GO

PRINT '========================================================================================';
PRINT 'ADC Energy Systems MS SQL Server 2019 Database Schema Script Executed Successfully!';
PRINT '========================================================================================';
