-- AlterTable
ALTER TABLE `OrderItem` ADD COLUMN `line` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `SalesOrder` ADD COLUMN `source` ENUM('WEB', 'COUNTER') NOT NULL DEFAULT 'WEB';
